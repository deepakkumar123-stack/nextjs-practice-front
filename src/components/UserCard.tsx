type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="p-4 border rounded-xl shadow-md bg-white hover:shadow-lg transition">
      <h2 className="text-lg font-bold text-blue-600">{user.name}</h2>
      <p className="text-gray-700">{user.email}</p>
      <p className="text-gray-500">{user.phone}</p>
    </div>
  );
}
