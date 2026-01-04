import { useMutation } from "@tanstack/react-query";
import * as firebase from "firebase/app";
import { type ReactNode, useEffect, useState } from "react";
import {
  firebaseCloudMessaging,
  setFirebaseToken,
} from "../../db/firebaseCloudMessaging";
import { useAuthStore } from "../../stores/auth-store";
import type { ConversationItem } from "../../types/_authenticated/messenger/chat";

interface Props {
  children: ReactNode;
}

export default function Notifications({ children }: Props) {
  const {
    auth: { user },
  } = useAuthStore();

  const [_messages, setMessages] = useState<ConversationItem[]>([]);

  const setFCM = useMutation({
    mutationFn: async (token: string) => {
      await setFirebaseToken(token);
    },
    mutationKey: ["set-fcm-token"],
  });

  useEffect(() => {
    async function initializeFcmToken() {
      const token = await firebaseCloudMessaging.init();
      if (token) {
        setFCM.mutate(token);
      }
    }

    // Set FCM token in backend when component mounts
    initializeFcmToken();

    // GET messages
    getMessages();

    // Listen for FCM messages
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("message", (event) => {
        console.log("FCM message received:", event.data);
      });
    }

    return () => {
      if (import.meta.env.NODE_ENV === "production") {
        navigator.serviceWorker.removeEventListener("message", (event) => {
          console.log("event listener removed", event.data);
        });
      }
    };
  }, []);

  const getMessages = () => {
    if (
      import.meta.env.NODE_ENV === "development" ||
      !firebase.messaging.isSupported()
    )
      return;

    const messaging = firebase.messaging();
    const userId = user?.id;

    messaging.onMessage((message) => {
      if (message?.data?.id !== userId) {
        setMessages((prev) => [...prev, message]);
      }
    });
  };

  return <div>{children}</div>;
}
