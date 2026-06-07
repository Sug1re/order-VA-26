"use client";

import { useEffect, useState } from "react";
import { getMembers } from "@/lib/firebase/getMembers";
import { Member } from "@/types/member";

export const useMembers = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const memberList = await getMembers();

        setMembers(memberList);
      } catch (err) {
        console.error(err);
        setError("参加者の取得に失敗しました");
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  return {
    members,
    loading,
    error,
  };
};