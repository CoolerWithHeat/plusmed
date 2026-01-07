import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CallTypes } from "../../../enums/call-types";
import { useStompSocket } from "../../../hooks/socket/use-general-socket";
import { useAuthStore } from "../../../stores/auth-store";
import type { StartCallResponse } from "../../../types/_authenticated/call";
import { setEncounterUrl } from "../../../utils/token-service";
import IncomeCall from "../income-call";
import { useCallStartStore } from "./call-store";

export default function GetDoctorCalls() {
  const { client } = useStompSocket();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    auth: { user },
  } = useAuthStore();
  const subscriptionsRef = useRef<{ doctor: string; patient: string } | null>(
    null
  );

  const { startCall, endCall, setIsCalling } = useCallStartStore();

  const handleClose = useCallback(() => {
    setIsCalling(false);
  }, [setIsCalling]);

  const handleDoctorMessage = useCallback(
    (response: StartCallResponse) => {
      startCall(response);

      switch (response.action) {
        case CallTypes.startCall:
          if (response.incomingCall) {
            setIsCalling(true);
          }
          break;
        case CallTypes.missedCall:
          handleClose();
          break;
        case CallTypes.acceptedCall:
          if (response.encounterUrl) {
            setEncounterUrl(response.encounterUrl);
            if (location.pathname.startsWith("/specialists")) {
              setIsCalling(true);
            } else {
              navigate("/doctor/consultation");
            }
          }
          break;
      }
    },
    [startCall, setIsCalling, handleClose, navigate, location.pathname]
  );

  const handlePatientMessage = useCallback(
    (response: StartCallResponse) => {
      startCall(response);

      switch (response.action) {
        case CallTypes.startCall:
          if (response.incomingCall) {
            setIsCalling(true);
          }
          break;
        case CallTypes.declineCall:
          endCall();
          setIsCalling(false);
          break;
        case CallTypes.acceptedCall:
          if (response.encounterUrl) {
            setEncounterUrl(response.encounterUrl);
            // Keep isCalling true when on specialists page for video conference
            if (location.pathname.startsWith("/specialists")) {
              setIsCalling(true);
            } else {
              navigate("/doctor/consultation");
            }
          }
          break;
        case CallTypes.missedCall:
          handleClose();
          break;
      }
    },
    [startCall, endCall, setIsCalling, handleClose, navigate, location.pathname]
  );

  useEffect(() => {
    if (!client?.connected || !user?.id) return;

    // Unsubscribe from previous subscriptions if they exist
    if (subscriptionsRef.current) {
      const { doctor, patient } = subscriptionsRef.current;
      client.unsubscribe(doctor);
      client.unsubscribe(patient);
    }

    const doctorTopic = `/topic/doctor-${user.id}`;
    const patientTopic = `/topic/patient-${user.id}`;

    const doctorSubscription = client.subscribe(doctorTopic, (message) => {
      try {
        const response = JSON.parse(message.body) as StartCallResponse;
        handleDoctorMessage(response);
      } catch (error) {
        console.error("Error parsing doctor message:", error);
      }
    });

    const patientSubscription = client.subscribe(patientTopic, (message) => {
      try {
        const response = JSON.parse(message.body) as StartCallResponse;
        handlePatientMessage(response);
      } catch (error) {
        console.error("Error parsing patient message:", error);
      }
    });

    // Store subscription IDs for cleanup
    subscriptionsRef.current = {
      doctor: doctorSubscription.id,
      patient: patientSubscription.id,
    };

    // Cleanup function
    return () => {
      if (client?.connected && subscriptionsRef.current) {
        const { doctor, patient } = subscriptionsRef.current;
        client.unsubscribe(doctor);
        client.unsubscribe(patient);
        subscriptionsRef.current = null;
      }
    };
  }, [client, user?.id, handleDoctorMessage, handlePatientMessage]);

  return <IncomeCall />;
}
