import type { User } from "./types";

const mockUsers: User[] = [
  {
    id: "1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: "2",
    name: "Alan Turing",
    email: "alan@example.com",
    role: "member",
    status: "active",
  },
  {
    id: "3",
    name: "Grace Hopper",
    email: "grace@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: "4",
    name: "Linus Torvalds",
    email: "linus@example.com",
    role: "member",
    status: "invited",
  },
  {
    id: "5",
    name: "Margaret Hamilton",
    email: "margaret@example.com",
    role: "member",
    status: "active",
  },
  {
    id: "6",
    name: "Dennis Ritchie",
    email: "dennis@example.com",
    role: "viewer",
    status: "suspended",
  },
  {
    id: "7",
    name: "Barbara Liskov",
    email: "barbara@example.com",
    role: "member",
    status: "active",
  },
  {
    id: "8",
    name: "Ken Thompson",
    email: "ken@example.com",
    role: "viewer",
    status: "active",
  },
  {
    id: "9",
    name: "Radia Perlman",
    email: "radia@example.com",
    role: "member",
    status: "invited",
  },
  {
    id: "10",
    name: "Donald Knuth",
    email: "donald@example.com",
    role: "viewer",
    status: "active",
  },
  {
    id: "11",
    name: "Katherine Johnson",
    email: "katherine@example.com",
    role: "member",
    status: "active",
  },
  {
    id: "12",
    name: "Tim Berners-Lee",
    email: "tim@example.com",
    role: "admin",
    status: "suspended",
  },
];

export async function getUsers(): Promise<User[]> {
  return mockUsers;
}
