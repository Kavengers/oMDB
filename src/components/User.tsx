import React from "react";
import { User } from "@/common/types";

type UserCardProps = {
  user: User;
};

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 w-64 hover:shadow-lg transition-shadow">
      <h2 className="text-lg font-semibold text-gray-800">{fullName}</h2>
      <p className="text-sm text-gray-500 capitalize">Gender: {user.gender}</p>
    </div>
  );
}

export default UserCard;
