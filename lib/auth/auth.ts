// import type { NextAuthOptions} from "next-auth"
// import  CredentialsProvider  from "next-auth/providers/credentials"



// // export const authOptions:NextAuthOptions ={

// //     session:{
// //        strategy:"jwt",
// //        maxAge:12 * 60 * 60
// //     },

// //     providers :[
// //         CredentialsProvider({
// //             name:"Credentials",


// //             Credentials:{
// //                 email:{
// //                     label:"Email",
// //                     type:"email"
// //                 },
// //                 password:{
// //                     label:"Password",
// //                     type:"password"
// //                 }
// //             },
// //             async authorize(credentials){
// //                 if(!credentials?.email || !credentials.password){
// //                 return null;
// //                 }
// //                 const response = await fetch(`${process.env.API_URL}/api/auth/login`,{
// //                  method:"POST",
// //                 headers:{
// //                     "Content-Type" :"application/json"
// //                 },
// //                 body:JSON.stringify({
// //                   email:credentials.email,
// //                   password:credentials.password
// //                 }),
// //                 cache:"no-store"
// //                 })
// //                 if(!response.ok){
// //                     return null;
// //                 }
// //                 const data = await response.json()
// //                 if(!data.user?.id){
// //                     return null
// //                 }
// //                 return({
// //                     id:String(data.user?.id),
// //                     name:data.user?.name ?? data.user?.email,
// //                     email: data.user.email,
// //                     role: data.user.role,
// //                 })
// //             }
// //         })
// //     ],
// //     callbacks:{
// //         async jwt({token ,user}){
// //             if(!user){
// //                 return null
// //             }
// //                if (user) {
// //         token.id = user.id;
// //         token.role = user.role;
// //       }
// //       return token;
// //         }
// //     },
// //     async session({ session, token }) {

// //       if (session.user) {
// //         session.user.id = token.id;
// //         session.user.role = token.role;
// //       }

// //       return session;
// //     },
// //     pages: {
// //     signIn: "/signin",
// //     error: "/signin",
// //   },
// //   secret: process.env.NEXTAUTH_SECRET,
// //   }




// export const authOptions: NextAuthOptions = {


//   session: {
//     strategy: "jwt",
//     maxAge: 12 * 60 * 60,
//   },

//   providers: [
//     CredentialsProvider({
//       name: "Credentials",

//       credentials: {
//         email: {
//           label: "Email",
//           type: "email",
//         },

//         password: {
//           label: "Password",
//           type: "password",
//         },
//       },

     
//       async authorize(credentials) {

//         if (!credentials?.email || !credentials?.password) {
//           return null;
//         }

//         const response = await fetch(
//           `${process.env.API_URL}/auth/login`,
          
//           {
//             method: "POST",

//             headers: {
//               "Content-Type": "application/json",
//             },

//             body: JSON.stringify({
//               email: credentials.email,
//               password: credentials.password,
//             }),

//             cache: "no-store",
//           }
//         );

//         if (!response.ok) {
//           return null;
//         }

//         const data = await response.json();

//         if (!data.user?.id) {
//           return null;
//         }

//         return {
//           id: String(data.user.id),
//           name: data.user.name ?? data.user.email,
//           email: data.user.email,
//           role: data.user.role,
//         };
//       },
//     }),
//   ],

 
//   callbacks: {

//     async jwt({ token, user }) {

//       if (user) {
//         token.id = user.id;
//         token.role = user.role;
//       }

//       return token;
//     },

//     async session({ session, token }) {

//       if (session.user) {
//         session.user.id = token.id;
//         session.user.role = token.role;
//       }

//       return session;
//     },
//   },

 
//   pages: {
//     signIn: "/signin",
//     error: "/signin",
//   },

  
//   secret: process.env.NEXTAUTH_SECRET,
// };


import "server-only";

import type { NextAuthOptions } from "next-auth";

import CredentialsProvider from "next-auth/providers/credentials";

import axios from "axios";

import { postPyApi } from "@/app/lib/api/pythonApi";

import type {
  AuthToken,
  LoginResponse,
  LoginPayload,
} from "@/app/type/auth";
import { refreshTokenLogic } from "./refreshToken";
import { isAuthBypassed } from "./authConfig";
import { demoAccounts } from "./demoAccounts";

import {
  getTokenExpiry,
  isTokenExpired,
} from "./tokenUtils";


export const authOptions: NextAuthOptions = {



  session: {
    strategy: "jwt",
    maxAge: 43200, 
  },


  

  jwt: {
    maxAge: 43200,
  },


  

  providers: [

    ...(isAuthBypassed ? [CredentialsProvider({
      id: "demo",
      name: "Development account",
      credentials: {
        account: { label: "Account", type: "text" },
        role: { label: "Role", type: "text" },
      },
      async authorize(credentials) {
        const account = credentials?.account
          ? demoAccounts.find(entry => entry.username === credentials.account)
          : demoAccounts.find(entry => entry.role === credentials?.role);
        if (!account) return null;
        return {
          id: account.id,
          name: account.name,
          email: `${account.username}@example.test`,
          demoRole: account.role,
        };
      },
    })] : []),

    CredentialsProvider({

      name: "Credentials",

      credentials: {

        identifier: {
          label: "Username",
          type: "text",
        },

        password: {
          label: "Password",
          type: "password",
        },

      },


      async authorize(credentials) {

        
        if (
          !credentials?.identifier?.trim() ||
          !credentials?.password
        ) {
          return null;
        }


       
        const loginPayload: LoginPayload = {

          identifier: credentials.identifier.trim(),

          password: credentials.password,

        };


        try {

          
          const loginRes = await postPyApi<
            LoginResponse,
            LoginPayload
          >(
            "auth/login",
            loginPayload
          );


         
          const userDetails = loginRes?.user;
          const roleName = userDetails?.role || userDetails?.roles?.[0] || "user";

          if (
            !loginRes?.access_token ||
            !loginRes.refresh_token ||
            !userDetails?.user_id ||
            !userDetails.email
          ) {
            console.error("Login API returned an incomplete response");
            return null;
          }

          const permissions = Object.fromEntries(
            (userDetails.permissions ?? []).map((permission) => [permission, true]),
          );
          const token: AuthToken = {
            access_token: loginRes.access_token,
            refresh_token: loginRes.refresh_token,
            token_type: loginRes.token_type ?? "bearer",
            expires_at: getTokenExpiry(loginRes.expires_at),
            userDetails: {
              userId: userDetails.user_id,
              username: userDetails.username?.trim() || userDetails.email,
              email: userDetails.email,
              roleName,
              permissions,
            },
          };

          return {
            id: userDetails.user_id,
            name: token.userDetails.username,
            email: userDetails.email,
            token,
          };


        } catch (error: unknown) {

          if (axios.isAxiosError(error)) {

            console.error(
              "Login API failed:",
              error.response?.status
            );

          } else {

            console.error("Unexpected login error");

          }

          return null;

        }

      },

    }),

  ],




  callbacks: {


    // SIGN-IN CALLBACK
    async signIn({ user }) {

      return Boolean(user.token?.access_token || (isAuthBypassed && user.demoRole));

    },


    // JWT CALLBACK
    // async jwt({ token, user }) {


    //   // Initial login
    //   if (user?.token) {

    //     const t = user.token;


    //     token.access_token = t.access_token;

    //     token.refresh_token = t.refresh_token;

    //     token.token_type = t.token_type;

    //     token.expires_in = t.expires_in;


    //     // Convert expiration to seconds
    //     let expiresAt = Number(t.expires_at);

    //     if (expiresAt > 9999999999) {

    //       expiresAt = Math.floor(expiresAt / 1000);

    //     }


    //     // Calculate expiration if expires_at is missing
    //     if (!Number.isFinite(expiresAt) || expiresAt <= 0) {

    //       const expiresIn = Number(t.expires_in);

    //       expiresAt =
    //         Number.isFinite(expiresIn) && expiresIn > 0
    //           ? Math.floor(Date.now() / 1000) + expiresIn
    //           : 0;

    //     }


    //     token.expires_at = expiresAt;


    //     // User information
    //     token.userId = String(t.userDetails.userId);

    //     token.username = t.userDetails.username;

    //     token.email = t.userDetails.email;

    //     token.role = t.userDetails.roleName;


    //     // Organization information
    //     token.organizationId =
    //       t.userDetails.organizationId;

    //     token.organizationName =
    //       t.userDetails.organizationName;


    //     // User permissions
    //     token.permissions =
    //       t.userDetails.permissions || {};


    //     token.refreshError = false;

    //     return token;

    //   }


    //   // Check access token expiration
    //   const now = Math.floor(Date.now() / 1000);

    //   const EXPIRY_BUFFER_SECONDS = 30;


    //   // Access token is still valid
    //   if (
    //     token.expires_at &&
    //     now < token.expires_at - EXPIRY_BUFFER_SECONDS
    //   ) {

    //     return token;

    //   }


    //   // Refresh API integration will be added next.
    //   // Until then, expired tokens must not be used.
    //   return {

    //     ...token,

    //     refreshError: true,

    //   };

    // },
    async jwt({ token, user }) {

      console.log("JWT callback invoked with token:", token, "and user:", user);
  if (isAuthBypassed && user?.demoRole) {
    return {
      sub: user.id,
      userId: user.id,
      username: user.name ?? "",
      email: user.email,
      role: user.demoRole,
      organizationId: "demo",
      organizationName: "Demo Workspace",
      demo: true,
    };
  }
  if (token.demo) {
    const account = isAuthBypassed && demoAccounts.find(entry => entry.id === token.userId);
    return account
      ? { ...token, username: account.name, email: `${account.username}@example.test`, role: account.role }
      : { refreshError: true };
  }

  

  if (user?.token) {

    const t = user.token;

    token.access_token = t.access_token;
    token.refresh_token = t.refresh_token;

    token.token_type = t.token_type;

    token.expires_in = t.expires_in;

    token.expires_at = getTokenExpiry(
      t.expires_at,
      t.expires_in
    );


   
    token.userId = String(t.userDetails.userId);

    token.username = t.userDetails.username;

    token.email = t.userDetails.email;

    token.role = t.userDetails.roleName;


  


   
    token.permissions =
      t.userDetails.permissions || {};


    token.refreshError = false;

    return token;

  }


  

  if (token.refreshError) {

    return token;

  }




  if (
    token.access_token &&
    !isTokenExpired(token.expires_at)
  ) {

    return token;

  }


 

  return await refreshTokenLogic(token);

},


    
    // async session({ session, token }) {

    //   session.expiresAt = token.expires_at;

    //   session.refreshError = token.refreshError;


    //   if (token.refreshError) {

    //     session.error = "RefreshAccessTokenError";

    //   }


    //   if (token.userId) {

    //     session.user = {

    //       id: token.userId,

    //       userId: token.userId,

    //       name: token.username,

    //       username: token.username || "",

    //       email: token.email,

    //       role: token.role || "user",

    //       organizationId: token.organizationId,

    //       organizationName: token.organizationName,

    //       permissions: token.permissions || {},

    //     };

    //   }


    //   return session;

    // },

async session({ session, token }) {
  session.demo = token.demo;

  session.expiresAt = token.expires_at;

  session.refreshError = token.refreshError;

  if (token.refreshError) {

    session.error = "RefreshAccessTokenError";

  }


  if (token.userId) {

    session.user = {

      id: token.userId,

      userId: token.userId,

      name: token.username,

      username: token.username || "",

      email: token.email,

      role: token.role || "user",

      

      permissions: token.permissions || {},

    };

  }

  return session;

},
    
    async redirect({ url, baseUrl }) {

      try {

        const target = new URL(url, baseUrl);

        if (
          target.origin === new URL(baseUrl).origin
        ) {

          return target.toString();

        }

      } catch {

       

      }

      return `${baseUrl}/dashboard`;

    },

  },




  pages: {

    signIn: "/signin",

    error: "/signin",

  },


  

  secret: process.env.NEXTAUTH_SECRET,
  

};
