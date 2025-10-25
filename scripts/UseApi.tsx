const BASE_URL = (process.env.REACT_APP_BASE_URL as string) || "http://localhost:3000";

export const getStudentData = async (id: string) => {
  const res = await fetch(`${BASE_URL}/api/students/${id}`);
  return res.json();
};

export const updateStudentMarks = async (id: string, body: any) => {
  const res = await fetch(`${BASE_URL}/api/students/${id}/marks`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
};
