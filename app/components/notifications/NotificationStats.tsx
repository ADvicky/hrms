import {
  Bell,
  Mail,
  CheckCircle,
} from "lucide-react";


interface NotificationStatsProps {
  totalCount: number;
  unreadCount: number;
  readCount: number;
}


export default function NotificationStats({
  totalCount,
  unreadCount,
  readCount,
}: NotificationStatsProps) {

  const stats = [
    {
      id: "total",
      title: "Total Notifications",
      count: totalCount,
      icon: Bell,
      color: "text-blue-600 dark:text-blue-400",
      background: "bg-blue-100 dark:bg-blue-500/15",
    },
    {
      id: "unread",
      title: "Unread",
      count: unreadCount,
      icon: Mail,
      color: "text-orange-600 dark:text-orange-400",
      background: "bg-orange-100 dark:bg-orange-500/15",
    },
    {
      id: "read",
      title: "Read",
      count: readCount,
      icon: CheckCircle,
      color: "text-green-600 dark:text-green-400",
      background: "bg-green-100 dark:bg-green-500/15",
    },
  ];


  return (
    <div className="
      grid
      grid-cols-1
      sm:grid-cols-3
      gap-4
      mb-6
    ">

      {stats.map((stat) => {

        const Icon = stat.icon;

        return (
          <div
            key={stat.id}
            className="
              flex
              items-center
              gap-4
              p-4
              min-w-0
              rounded-lg
              border
              border-gray-200
              dark:border-white/15
              bg-white
              dark:bg-slate-700/20
            "
          >

            {/* Icon */}
            <div
              className={`
                w-12
                h-12
                shrink-0
                rounded-lg
                flex
                items-center
                justify-center
                ${stat.color}
                ${stat.background}
              `}
            >
              <Icon size={24} />
            </div>


            {/* Count and Title */}
            <div className="flex-1 min-w-0">

              <h2 className="text-2xl font-semibold">
                {stat.count}
              </h2>

              <p className="
                text-sm
                text-gray-500
                dark:text-gray-400
                break-words
              ">
                {stat.title}
              </p>

            </div>

          </div>
        );

      })}

    </div>
  );
}