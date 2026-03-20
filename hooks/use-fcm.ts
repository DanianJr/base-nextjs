"use client";

import { useEffect, useState } from "react";
import type { MessagePayload } from "firebase/messaging";
import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "@/lib/firebase";

export function useFCM() {
  const [token, setToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<null | MessagePayload>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !messaging) return;

    const requestPermission = async () => {
      try {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          const currentToken = await getToken(messaging, {
            vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
          });
          if (currentToken) {
            setToken(currentToken);
            console.error("FCM Token: ", currentToken);
          } else {
            console.error(
              "No registration token available. Request permission to generate one."
            );
          }
        } else {
          console.error("Unable to get permission to notify.");
        }
      } catch (error) {
        console.error("An error occurred while retrieving token. ", error);
      }
    };

    requestPermission();

    const unsubscribe = onMessage(messaging, (payload) => {
      console.error("Message received. ", payload);
      setNotification(payload);
    });

    return () => unsubscribe();
  }, []);

  return { token, notification };
}
