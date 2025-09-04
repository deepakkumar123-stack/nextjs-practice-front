import Card, { CardBody, CardHeader } from "@/components/ui/Card";
import DemoAlert from "@/components/ui/testDailog";
import Toast from "@/components/ui/TestToast";
import UserCard from "@/components/UserCard";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export default async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store", // always fresh data
  });
  const users: User[] = await res.json();

  return (
    <>
      {" "}
      <Card>
        <CardHeader>
          <h1 className="text-3xl font-bold text-center mb-8">
            👤 User Directory
          </h1>
        </CardHeader>
        <CardBody>
          {" "}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </CardBody>
      </Card>
      {/* <main className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          👤 User Directory
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </main> */}
      <div>
        <Toast />
        <DemoAlert />
      </div>
    </>
  );
}
