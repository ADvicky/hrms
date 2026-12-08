// import "server-only";
// import axios from "axios";

// const pythonAPIBaseURL =
//   process.env.PYTHON_API_BASE_URL;

// const pythonAPIDefaultURL =
//   process.env.PYTHON_API_DEFAULT_URL;

// if (!pythonAPIBaseURL || !pythonAPIDefaultURL) {
//   throw new Error("Python API URL is not configured");
// }

// const pythonApi = axios.create({

//   baseURL: `${pythonAPIBaseURL}${pythonAPIDefaultURL}`,

//   timeout: 15000,

//   headers: {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   },

//   allowAbsoluteUrls: false,

//   maxRedirects: 0,

// });

// export default pythonApi;


// export async function getPyApi<T>(
//   url: string,
//   accessToken?: string
// ): Promise<T> {

//   const response = await pythonApi.get<T>(url, {
//     headers: accessToken
//       ? {
//           Authorization: `Bearer ${accessToken}`,
//         }
//       : {},
//   });

//   return response.data;
// }


// export async function postPyApi<T, D = unknown>(
//   url: string,
//   data: D,
//   accessToken?: string
// ): Promise<T> {

//   const response = await pythonApi.post<T>(
//     url,
//     data,
//     {
//       headers: accessToken
//         ? {
//             Authorization: `Bearer ${accessToken}`,
//           }
//         : {},
//     }
//   );

//   return response.data;
// }

// export async function putPyApi<T, D = unknown>(
//   url: string,
//   data: D,
//   accessToken?: string
// ): Promise<T> {

//   const response = await pythonApi.put<T>(
//     url,
//     data,
//     {
//       headers: accessToken
//         ? {
//             Authorization: `Bearer ${accessToken}`,
//           }
//         : {},
//     }
//   );

//   return response.data;
// }

// export async function deletePyApi<T>(
//   url: string,
//   accessToken?: string
// ): Promise<T> {

//   const response = await pythonApi.delete<T>(url, {
//     headers: accessToken
//       ? {
//           Authorization: `Bearer ${accessToken}`,
//         }
//       : {},
//   });

//   return response.data;
// }


import "server-only";

import axios from "axios";

const pythonAPIBaseURL =
  process.env.PYTHON_API_BASE_URL;

const pythonAPIDefaultURL =
  process.env.PYTHON_API_DEFAULT_URL;

const pythonAPIURL = pythonAPIBaseURL && pythonAPIDefaultURL
  ? `${pythonAPIBaseURL}${pythonAPIDefaultURL}`
  : undefined;
const missingPythonAPIURLMessage = "Python API URL is not configured";

if (!pythonAPIURL && process.env.NODE_ENV !== "development") {
  throw new Error(missingPythonAPIURLMessage);
}


const pythonApi = axios.create({

  baseURL: pythonAPIURL,

  timeout: 15000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

  allowAbsoluteUrls: false,

  maxRedirects: 0,

});


if (!pythonAPIURL) {
  pythonApi.interceptors.request.use(() => {
    throw new Error(missingPythonAPIURLMessage);
  });
}

// GET API
export async function getPyApi<T>(
  url: string,
  accessToken?: string
): Promise<T> {

  const response = await pythonApi.get<T>(url, {

    headers: accessToken
      ? {
          Authorization: `Bearer ${accessToken}`,
        }
      : {},

  });

  return response.data;

}

export async function getPyTextApi(
  url: string,
  accessToken?: string,
): Promise<string> {
  const response = await pythonApi.get<string>(url, {
    responseType: "text",
    headers: {
      Accept: "text/csv, text/plain",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  });

  return response.data;
}


// POST API
export async function postPyApi<T, D = unknown>(
  url: string,
  data: D,
  accessToken?: string
): Promise<T> {

 console.log("Python API URL:", pythonAPIURL);

  if (process.env.NODE_ENV === "development") {
    console.info(`[Python API] POST ${pythonApi.getUri({ url })}`);
  }

  const response = await pythonApi.post<T>(
    url,
    data,
    {

      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : {},

    }
  );

  return response.data;

}

// PUT API
export async function putPyApi<T, D = unknown>(
  url: string,
  data: D,
  accessToken?: string
): Promise<T> {
  const response = await pythonApi.put<T>(url, data, {
    headers: accessToken
      ? {
          Authorization: `Bearer ${accessToken}`,
        }
      : {},
  });

  return response.data;
}

// PATCH API
export async function patchPyApi<T, D = unknown>(
  url: string,
  data: D,
  accessToken?: string
): Promise<T> {
  const response = await pythonApi.patch<T>(url, data, {
    headers: accessToken
      ? {
          Authorization: `Bearer ${accessToken}`,
        }
      : {},
  });

  return response.data;
}

// DELETE API
export async function deletePyApi(
  url: string,
  accessToken?: string
): Promise<void> {
  await pythonApi.delete<void>(url, {
    headers: accessToken
      ? {
          Authorization: `Bearer ${accessToken}`,
        }
      : {},
  });
}


export default pythonApi;
