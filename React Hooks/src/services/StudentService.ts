export type Student = {
  id: number;
  name: string;
  attendance: number;
  status: "Active" | "Inactive";
};

export async function getStudents(): Promise<Student[]> {
  const response = await fetch("http://localhost:5124/api/students");

  if (!response.ok) {
    throw new Error("Unable to fetch students");
  }

  return response.json();
}
