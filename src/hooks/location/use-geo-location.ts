import { useEffect } from "react";

export const useRequestGeolocation = () => {
  useEffect(() => {
    if (!("geolocation" in navigator)) return;

    navigator.permissions
      ?.query({ name: "geolocation" })
      .then((result) => {
        if (result.state === "granted") {
          navigator.geolocation.getCurrentPosition(() => { });
        }

        if (result.state === "prompt") {
          navigator.geolocation.getCurrentPosition(
            () => { },
            () => { }
          );
        }
      })
      .catch(() => {
        navigator.geolocation.getCurrentPosition(
          () => { },
          () => { }
        );
      });
  }, []);
};
