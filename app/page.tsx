// import Image from "next/image";
// import { redirect } from "next/navigation";

// export default function Home() {
//   return (
//     redirect("/signin")
//   );
// }

import { redirect } from "next/navigation";

import { isAuthBypassed } from "@/lib/auth/authConfig";

export default function Home() {

  if (isAuthBypassed) {

    redirect("/dashboard");

  }

  redirect("/signin");

}
