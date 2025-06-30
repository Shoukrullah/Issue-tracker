import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { User } from "next-auth";
import axiosInstance from "./axiosInstance";

function useUsers() {
  const fetchUsers = async () => {
    const req = await axios.get<User[]>("/api/users");
    return req.data;
  };
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 60 * 1000, //1 minute
  });
}
export default useUsers;
