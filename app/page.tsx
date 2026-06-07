"use client";

import { useState } from "react";
import { Button, Container, Typography } from "@mui/material";
import { MemberList } from "@/components/List/MemberList";
import { useMembers } from "@/hooks/useMembers";
import { shuffle } from "@/lib/utils/shuffle";
import { Member } from "@/types/member";
import { ResultList } from "@/components/List/ResultList";

export default function Home() {
  const { members } = useMembers();
  const [result, setResult] = useState<Member[]>([]);
  const [presentMembers, setPresentMembers] = useState<Member[]>([]);

  const onShuffle = () => {
    const sfMembers = shuffle(presentMembers);

    setResult(sfMembers);
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
        VA1順番メーカー
      </Typography>

      <MemberList onAttendance={setPresentMembers} />

      <Button
        fullWidth
        disableRipple
        variant="contained"
        onClick={onShuffle}
        disabled={members.length < 2}
      >
        順番を決める
      </Button>

      {result.length > 0 && (
        <>
          <ResultList resultMember={result} />
        </>
      )}
    </Container>
  );
}
