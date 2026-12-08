// import type { LucideIcon } from "lucide-react";

// interface KpiCard {
//   title: string;
//   value: string | number;
//   icon: LucideIcon;
//   color?: string;
// }

// interface DashboardKpiCardsProps {
//   cards: KpiCard[];
// }

// function DashboardKpiCards({
//   cards,
// }: DashboardKpiCardsProps) {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-1">

//       {cards.map((card) => {
//         const Icon = card.icon;

//         return (
//           <div
//             key={card.title}
//             className="bg-white dark:bg-black dark:border dark:border-white/15 dark:hover:shadow-[0_10px_8px_rgba(101,168,121,0.4)]  dark:text-white
//             rounded-xl p-5 min-w-0
//             hover:shadow-[0_10px_8px_rgba(101,168,121,0.4)] 
//             shadow-[0_0_10px_rgba(0,0,0,0.08)]
//             flex flex-col gap-3"
//           >
//             <div className="flex items-center justify-between gap-2">

//               <span className="text-sm text-gray-500 dark:text-gray-300">
//                 {card.title}
//               </span>

//               <div className="bg-emerald-100 rounded-lg p-2 shrink-0 dark:bg-gray-800 dark:text-white ">
//                 <Icon
//                   size={18}
//                   className={card.color ?? "text-emerald-700 dark:text-white"}
//                 />
//               </div>

//             </div>

//             <h2 className="text-2xl font-bold break-words">
//               {card.value}
//             </h2>

//           </div>
//         );
//       })}

//     </div>
//   );
// }

// export default DashboardKpiCards;



"use client";

import type { LucideIcon } from "lucide-react";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";
import CircularProgress from "./timesheet/CircularProgress";

export interface KpiCard {
  id?: number;
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string;
  iconColor?: string;

  unit?: string;
  subtitle?: string;

  type?: "summary" | "progress" | "chart" | "status" | "circular";

  footerLabel?: string;
  footerValue?: string;

  progress?: number;
  target?: number;
  budget?: number;

  chartData?: number[];

  statusData?: {
    id: number;
    label: string;
    value: number;
    color: string;
  }[];
}

interface DashboardKpiCardsProps {
  cards: KpiCard[];
}

function DashboardKpiCards({
  cards,
}: DashboardKpiCardsProps) {

  return (
    <div className="
      grid grid-cols-1
      sm:grid-cols-2
      xl:grid-cols-4
      gap-4
      w-full min-w-0
    ">

      {cards.map((card) => {

        const Icon = card.icon;

        return (
          <div
            key={card.id ?? card.title}
            className="
              flex flex-col gap-4
              w-full min-w-0
              bg-white dark:bg-black
              border border-gray-200
              dark:border-white/15
              dark:text-white
              rounded-xl p-5
              shadow-sm
              hover:shadow-[0_10px_8px_var(--shadow-accent-soft)]
              transition-shadow duration-300
            "
          >

        

            <div className="
              flex items-center
              justify-between gap-2
            ">

              <span className="
                text-sm font-medium
                text-gray-500
                dark:text-gray-300
              ">
                {card.title}
              </span>

              {/* <div className="
                flex items-center justify-center
                size-10 shrink-0
                bg-emerald-100
                dark:bg-gray-800
                rounded-lg
              ">

                <Icon
                  size={18}
                  className={
                    card.color ??
                    "text-emerald-700 dark:text-white"
                  }
                />

              </div> */}

              {card.type !== "circular" && (

  <div className="
    flex items-center justify-center
    size-10 shrink-0
    bg-emerald-100
    dark:bg-gray-800
    rounded-lg
  ">

    <Icon
      size={18}
      className={
        card.iconColor ??
        card.color ??
        "text-emerald-700 dark:text-white"
      }
    />

  </div>

)}

            </div>


           

            {/* <div className="
              flex flex-wrap
              items-baseline gap-2
            ">

              <h2 className="
                text-3xl font-bold
                break-words
              ">

                {typeof card.value === "number"
                  ? card.value.toLocaleString("en-US")
                  : card.value}

                {card.unit === "%" && "%"}

              </h2>

              {card.unit && card.unit !== "%" && (

                <span className="
                  text-sm text-gray-500
                  dark:text-gray-400
                ">
                  {card.unit}
                </span>

              )}

              {card.subtitle && (

                <span className="
                  text-xs font-medium
                  text-primary
                ">
                  {card.subtitle}
                </span>

              )}

            </div> */}


{/* Main Value Section */}

<div className="
  flex items-center justify-between
  gap-3 min-w-0
">

  {/* Left Side: Value and Description */}

  <div className="flex flex-col gap-2 min-w-0">

    <div className="
      flex flex-wrap
      items-baseline gap-2
    ">

      <h2 className="
        text-3xl font-bold
        break-words
      ">

        {typeof card.value === "number"
          ? card.value.toLocaleString("en-US")
          : card.value}

        {card.unit === "%" && "%"}

      </h2>


      {card.unit && card.unit !== "%" && (

        <span className="
          text-sm text-gray-500
          dark:text-gray-400
        ">
          {card.unit}
        </span>

      )}


      {card.subtitle && (

        <span className="
          text-xs font-medium
          text-primary
        ">
          {card.subtitle}
        </span>

      )}

    </div>


    {/* Circular Card Footer */}

    {card.type === "circular" && (

      <p className="
        text-sm text-gray-500
        dark:text-gray-400
      ">
        {card.footerLabel}
      </p>

    )}

  </div>


  {/* Right Side: Circular Progress */}

  {card.type === "circular" && (

    <CircularProgress
      progress={card.progress ?? 0}
      label={card.footerValue}
      size={75}
    />

  )}

</div>

            

            {card.type === "summary" && (

              <div className="
                flex flex-wrap
                items-center justify-between
                gap-2 mt-auto pt-3
                border-t border-gray-200
                dark:border-white/15
              ">

                <span className="
                  text-sm text-gray-500
                  dark:text-gray-400
                ">
                  {card.footerLabel}
                </span>

                <span className="
                  text-sm font-medium
                  text-primary
                ">
                  {card.footerValue}
                </span>

              </div>

            )}


            

            {card.type === "progress" && (

              <div className="
                flex flex-col gap-2
                mt-auto
              ">

                <div className="
                  flex flex-wrap
                  items-center justify-between
                  gap-2 text-xs
                ">

                  <span className="
                    text-gray-500
                    dark:text-gray-400
                  ">
                    {card.footerLabel}
                  </span>

                  <span className="font-medium">
                    {card.footerValue}
                  </span>

                </div>

                

                <div
                  role="progressbar"
                  aria-label={card.title}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={
                    Math.min(100, Math.max(0, card.progress ?? 0))
                  }
                  className="
                    w-full h-2
                    rounded-full
                    bg-primary/15
                    overflow-hidden
                  "
                >

                  <div
                    className="
                      h-full rounded-full
                      bg-secondary
                      transition-all duration-500
                    "
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, card.progress ?? 0)
                      )}%`,
                    }}
                  />

                </div>

              </div>

            )}


            

            {card.type === "chart" && (

              <div className="
                flex items-end
                justify-between
                gap-2 mt-auto
              ">

                <div className="
                  flex flex-col gap-1
                  min-w-0
                ">

                  <span className="
                    text-sm text-gray-500
                    dark:text-gray-400
                  ">
                    {card.footerLabel}
                  </span>

                  <span className="
                    text-sm font-medium
                    text-primary
                  ">
                    {card.footerValue}
                  </span>

                </div>

                <div className="
                  w-24 h-12
                  shrink-0
                ">

                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >

                    <AreaChart
                      data={card.chartData?.map(
                        (value, index) => ({
                          index,
                          value,
                        })
                      ) ?? []}
                    >

                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="var(--color-chart-trend)"
                        fill="var(--color-chart-trend)"
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />

                    </AreaChart>

                  </ResponsiveContainer>

                </div>

              </div>

            )}


         

            {card.type === "status" && (

              <div className="
                flex flex-wrap
                items-center justify-between
                gap-2 mt-auto pt-3
                border-t border-gray-200
                dark:border-white/15
              ">

                {card.statusData?.map((status) => (

                  <span
                    key={status.id}
                    className={`
                      text-xs font-medium
                      ${status.color}
                    `}
                  >
                    {status.value} {status.label}
                  </span>

                ))}

              </div>

            )}

          </div>
        );
      })}

    </div>
  );
}

export default DashboardKpiCards;
