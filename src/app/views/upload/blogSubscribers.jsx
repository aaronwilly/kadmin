import { useEffect, useState } from "react";
import UserCategoryCard from "./components/user-category-card"
import { GetBlogSubscribers } from "app/common/api";

export default function UserDashboard() {

  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    const fetchSubscribers = async () => {
      const response = await GetBlogSubscribers();
      response && setSubscribers(response);
    }

    fetchSubscribers();
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto p-6 md:p-8">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-800">User Blog Subscribers</h1>
          <p className="text-gray-500 mt-1 text-sm">Monitor and manage user accounts across categories</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <UserCategoryCard
            title="All Users"
            count={subscribers.length}
            users={subscribers.map(x => x.email)}
            accentColor="bg-emerald-500"
          />

        </div>
      </div>
    </main>
  )
}
