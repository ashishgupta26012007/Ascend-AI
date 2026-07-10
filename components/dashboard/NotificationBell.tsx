"use client";

import { useEffect, useState, useTransition } from "react";
import {
  Bell,
  BellRing,
  CheckCheck,
} from "lucide-react";

import {
  getNotifications,
  markNotificationRead,
} from "@/app/actions/notification";

type Notification = {
  id: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
  loadNotifications();

  const interval = setInterval(() => {
    loadNotifications();
  }, 3000);

  return () => clearInterval(interval);
}, []);

  async function loadNotifications() {
    const data = await getNotifications();
    setNotifications(data);
  }

  const unread = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="relative">

      <button
        onClick={() => setOpen(!open)}
        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card hover:bg-accent"
      >
        {unread > 0 ? (
          <BellRing className="h-5 w-5" />
        ) : (
          <Bell className="h-5 w-5" />
        )}

        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-96 rounded-2xl border border-border bg-background shadow-2xl">

          <div className="border-b border-border p-4 font-semibold">
            Notifications
          </div>

          <div className="max-h-[420px] overflow-y-auto">

            {notifications.length === 0 && (
              <div className="p-6 text-center text-muted-foreground">
                No notifications
              </div>
            )}

            {notifications.map((item) => (
              <div
                key={item.id}
                className="border-b border-border p-4"
              >
                <h4 className="font-medium">
                  {item.title}
                </h4>

                <p className="mt-1 text-sm text-muted-foreground">
                  {item.message}
                </p>

                {!item.is_read && (
                  <button
                    disabled={pending}
                    className="mt-3 flex items-center gap-2 text-sm text-primary"
                    onClick={() =>
                      startTransition(async () => {
                        await markNotificationRead(item.id);
                        await loadNotifications();
                      })
                    }
                  >
                    <CheckCheck className="h-4 w-4" />
                    Mark as read
                  </button>
                )}
              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}