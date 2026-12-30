type StudentProfileProps = {
  name: string;
};

function StudentProfile({ name }: StudentProfileProps) {
  return <h2>{name}</h2>;
}

export default StudentProfile;
