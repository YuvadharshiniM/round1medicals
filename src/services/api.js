const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  let url = `${API_URL}?page=${page}&limit=${limit}`;

  if (type) {
    url += `&notification_type=${type}`;
  }

  const response = await fetch(url);
  return response.json();
};