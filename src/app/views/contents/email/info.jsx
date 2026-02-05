import UserCategoryCard from "./components/user-category-card"
import UserStats from "./components/user-stats"

export default function UserDashboard() {
  
  const allUsers = {
    count: 1409,
    users: [
      "gotchaonklik@gmail.com",
      "petsarepeopletooonkik@yahoo.com",
      "kookingnewtooonklik@gmail.com",
      "dailysportsonklik@gmail.com",
      "2022measley@gmail.com",
    ],
  }

  const deletedUsers = {
    count: 139,
    users: [
      "israel.gerhold@msnmessger.com",
      "dilian25@batmessger.com",
      "dorothyannesnsp35@gmail.com",
      "info@prestnyc.com",
      "matthewib@aol.com",
    ],
  }

  const nonEmailUsers = {
    count: 76,
    users: ["+1-5038876889", "+1-6467307971", "+1-5038873306", "+1-3477537835", "+1-9142087200"],
  }

  const fraudUsers = {
    count: 79,
    users: [
      "israel.gerhold@msnmessger.com",
      "dilian25@batmessger.com",
      "christian.kshierin@msnmessger.com",
      "rubyquinn97@gmail.com",
      "lavern_rolfson11@350679c.com",
    ],
  }

  const appleUsers = {
    count: 216,
    users: [
      "jftbgchpd9@privatelay.appleid.com",
      "j22j9ynbgy@privatelay.appleid.com",
      "hygwv46nzd@privatelay.appleid.com",
      "hdbhqbo87c@privatelay.appleid.com",
      "qyyx44mdh@privatelay.appleid.com",
    ],
  }

  const temporaryUsers = {
    count: 67,
    users: [
      "yjpfof2310@lassora.com",
      "depoyoh544@jomspar.com",
      "pejacag753@percent.com",
      "jojov8915@aintady.com",
      "leboso5813@chahed.com",
    ],
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto p-6 md:p-8">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-800">User Email Information</h1>
          <p className="text-gray-500 mt-1 text-sm">Monitor and manage user accounts across categories</p>
        </header>

        <div className="mb-8">
          <UserStats />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <UserCategoryCard
            title="All Users"
            count={allUsers.count}
            users={allUsers.users}
            accentColor="bg-emerald-500"
          />
          <UserCategoryCard
            title="Deleted Users"
            count={deletedUsers.count}
            users={deletedUsers.users}
            accentColor="bg-slate-400"
          />
          <UserCategoryCard
            title="Non-Email Users"
            count={nonEmailUsers.count}
            users={nonEmailUsers.users}
            accentColor="bg-amber-500"
          />
          <UserCategoryCard
            title="Fraud Users"
            count={fraudUsers.count}
            users={fraudUsers.users}
            accentColor="bg-red-500"
          />
          <UserCategoryCard
            title="Apple Users"
            count={appleUsers.count}
            users={appleUsers.users}
            accentColor="bg-sky-500"
          />
          <UserCategoryCard
            title="Temporary Users"
            count={temporaryUsers.count}
            users={temporaryUsers.users}
            accentColor="bg-purple-500"
          />
        </div>
      </div>
    </main>
  )
}
