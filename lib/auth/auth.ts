import type { NextAuthOptions} from "next-auth"
import  CredentialsProvider  from "next-auth/providers/credentials"



// export const authOptions:NextAuthOptions ={

//     session:{
//        strategy:"jwt",
//        maxAge:12 * 60 * 60
//     },

//     providers :[
//         CredentialsProvider({
//             name:"Credentials",


//             Credentials:{
//                 email:{
//                     label:"Email",
//                     type:"email"
//                 },
//                 password:{
//                     label:"Password",
//                     type:"password"
//                 }
//             },
//             async authorize(credentials){
//                 if(!credentials?.email || !credentials.password){
//                 return null;
//                 }
//                 const response = await fetch(`${process.env.API_URL}/api/auth/login`,{
//                  method:"POST",
//                 headers:{
//                     "Content-Type" :"application/json"
//                 },
//                 body:JSON.stringify({
//                   email:credentials.email,
//                   password:credentials.password
//                 }),
//                 cache:"no-store"
//                 })
//                 if(!response.ok){
//                     return null;
//                 }
//                 const data = await response.json()
//                 if(!data.user?.id){
//                     return null
//                 }
//                 return({
//                     id:String(data.user?.id),
//                     name:data.user?.name ?? data.user?.email,
//                     email: data.user.email,
//                     role: data.user.role,
//                 })
//             }
//         })
//     ],
//     callbacks:{
//         async jwt({token ,user}){
//             if(!user){
//                 return null
//             }
//                if (user) {
//         token.id = user.id;
//         token.role = user.role;
//       }
//       return token;
//         }
//     },
//     async session({ session, token }) {

//       if (session.user) {
//         session.user.id = token.id;
//         session.user.role = token.role;
//       }

//       return session;
//     },
//     pages: {
//     signIn: "/signin",
//     error: "/signin",
//   },
//   secret: process.env.NEXTAUTH_SECRET,
//   }




export const authOptions: NextAuthOptions = {


  session: {
    strategy: "jwt",
    maxAge: 12 * 60 * 60,
  },

  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },

        password: {
          label: "Password",
          type: "password",
        },
      },

     
      async authorize(credentials) {

        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const response = await fetch(
          `${process.env.API_URL}/api/auth/login`,
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),

            cache: "no-store",
          }
        );

        if (!response.ok) {
          return null;
        }

        const data = await response.json();

        if (!data.user?.id) {
          return null;
        }

        return {
          id: String(data.user.id),
          name: data.user.name ?? data.user.email,
          email: data.user.email,
          role: data.user.role,
        };
      },
    }),
  ],

 
  callbacks: {

    async jwt({ token, user }) {

      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {

      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }

      return session;
    },
  },

 
  pages: {
    signIn: "/signin",
    error: "/signin",
  },

  
  secret: process.env.NEXTAUTH_SECRET,
};