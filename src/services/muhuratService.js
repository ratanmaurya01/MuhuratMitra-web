import { apiCall } from "@/lib/api";

// Save generated Muhurat
export const saveMuhurat = (data) =>
  apiCall({
    endpoint: "/muhurat/save",
    method: "POST",
    data,
  });

// Get logged-in user's Muhurat history
export const getMyMuhuratHistory = () =>
  apiCall({
    endpoint: "/muhurat/my-history",
    method: "GET",
  });

// Get single Muhurat details
export const getMuhuratById = (id) =>
  apiCall({
    endpoint: `/muhurat/${id}`,
    method: "GET",
  });

// Delete saved Muhurat
export const deleteMuhurat = (id) =>
  apiCall({
    endpoint: `/muhurat/${id}`,
    method: "DELETE",
  });
