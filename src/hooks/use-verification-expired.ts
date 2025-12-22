import { useEffect, useRef, useState } from "react";

// crete OTP expire time in milliseconds
function createOtpExpireTime({ durationInSeconds = 90 }: { durationInSeconds: number }): number {
    return Date.now() + durationInSeconds * 1000; // Convert seconds to milliseconds
}

// get remaining time in mm:ss format
function getRemainingOtpTime(expireAt: number): string {
    const diff = expireAt - Date.now();

    if (diff <= 0) return "00:00";

    const minutes = Math.floor(diff / 1000 / 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function useVerifycationExpired(durationInSeconds: number) {
    const expireTimeRef = useRef<number>(createOtpExpireTime({ durationInSeconds }));
    const currentTime = Date.now()
    const [timeLeft, setTimeLeft] = useState<string>(
        getRemainingOtpTime(expireTimeRef.current)
    );
    const [isExpired, setIsExpired] = useState(false);

    console.log(currentTime, 'expire at:', expireTimeRef.current, 'time left:', timeLeft, 'isExpired:', isExpired);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const time = getRemainingOtpTime(expireTimeRef.current);
            setTimeLeft(time);

            if (time === "00:00") {
                setIsExpired(true);
                clearInterval(intervalId);
            }
        }, 1000);

        return () => clearInterval(intervalId);
    }, []);

    const restart = () => {
        expireTimeRef.current = createOtpExpireTime({ durationInSeconds });
        setIsExpired(false);
        setTimeLeft(getRemainingOtpTime(expireTimeRef.current));
    };


    return {
        timeLeft,
        isExpired,
        restart,
    };
}

export {useVerifycationExpired, createOtpExpireTime, getRemainingOtpTime }