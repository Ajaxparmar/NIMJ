// // Example: app/admin/users/page.tsx (simplified)
// "use client";

// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // ... other imports
// type User = {
//     id: string;
//     username: string;
//     email: string;
//     role: "ADMIN" | "USER";
//     createdAt: string;
//     updatedAt: string;
// };


// export default function UsersAdminPage() {

//     const [formData, setFormData] = useState({ username: "", email: "", password: "", role: "USER" });
//     const [open, setOpen] = useState(false);

//     const [users, setUsers] = useState<User[]>([]);

//     const fetchUsers = async () => {
//         const res = await fetch("/api/admin/users");
//         const json = await res.json();
//         console.log(json);

//         if (json.success) setUsers(json.data);
//     };

//     useEffect(() => {
//         const fetchData = async () => {
//             await fetchUsers();
//         };
//         fetchData();
//     }, []);

//     const handleSubmit = async (e: { preventDefault: () => void; }) => {
//         e.preventDefault();
//         const res = await fetch("/api/admin/users", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(formData),
//         });
//         console.log(res);

//         if (res.ok) {
//             setOpen(false);
//             fetchUsers();
//             // reset form...
//         }
//     };

//     return (
//         <div className="p-6">
//             <div className="flex justify-between mb-6">
//                 <h2 className="text-2xl font-bold">Users Management</h2>
//                 <Dialog open={open} onOpenChange={setOpen}>
//                     <DialogTrigger asChild>
//                         <Button>Add User</Button>
//                     </DialogTrigger>
//                     <DialogContent>
//                         <DialogHeader>
//                             <DialogTitle>Create New User</DialogTitle>
//                         </DialogHeader>
//                         <form onSubmit={handleSubmit} className="space-y-4">
//                             <div>
//                                 <Label>Username</Label>
//                                 <Input
//                                     value={formData.username}
//                                     onChange={(e) => setFormData({ ...formData, username: e.target.value })}
//                                     required
//                                 />
//                             </div>
//                             <div>
//                                 <Label>Email</Label>
//                                 <Input
//                                     type="email"
//                                     value={formData.email}
//                                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                                     required
//                                 />
//                             </div>
//                             <div>
//                                 <Label>Password</Label>
//                                 <Input
//                                     type="password"
//                                     value={formData.password}
//                                     onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                                     required
//                                 />
//                             </div>
//                             <div>
//                                 <Label>Role</Label>
//                                 <Select
//                                     value={formData.role}
//                                     onValueChange={(v) => setFormData({ ...formData, role: v })}
//                                 >
//                                     <SelectTrigger>
//                                         <SelectValue placeholder="Select role" />
//                                     </SelectTrigger>
//                                     <SelectContent>
//                                         <SelectItem value="ADMIN">Admin</SelectItem>
//                                         <SelectItem value="USER">User</SelectItem>
//                                     </SelectContent>
//                                 </Select>
//                             </div>
//                             <Button type="submit" className="w-full">Create User</Button>
//                         </form>
//                     </DialogContent>
//                 </Dialog>
//             </div>

//             <div className="rounded-md border">
//                 <table className="w-full text-sm">
//                     <thead className="bg-muted">
//                         <tr>
//                             <th className="p-3 text-left">Username</th>
//                             <th className="p-3 text-left">Email</th>
//                             <th className="p-3 text-left">Role</th>
//                             <th className="p-3 text-left">Created</th>
//                             <th className="p-3 text-right">Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {users.length === 0 && (
//                             <tr>
//                                 <td colSpan={5} className="p-4 text-center text-muted-foreground">
//                                     No users found
//                                 </td>
//                             </tr>
//                         )}

//                         {users.map((user) => (
//                             <tr key={user.id} className="border-t">
//                                 <td className="p-3">{user.username}</td>
//                                 <td className="p-3">{user.email}</td>
//                                 <td className="p-3">
//                                     <span
//                                         className={`px-2 py-1 rounded text-xs ${user.role === "ADMIN"
//                                                 ? "bg-red-100 text-red-700"
//                                                 : "bg-green-100 text-green-700"
//                                             }`}
//                                     >
//                                         {user.role}
//                                     </span>
//                                 </td>
//                                 <td className="p-3">
//                                     {new Date(user.createdAt).toLocaleDateString()}
//                                 </td>
//                                 <td className="p-3 text-right space-x-2">
//                                     <Button size="sm" variant="outline">
//                                         Edit
//                                     </Button>
//                                     <Button size="sm" variant="destructive">
//                                         Delete
//                                     </Button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//         </div>
//     );
// }



"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, Search } from "lucide-react";

type Role = "ADMIN" | "USER" | "SUPER_ADMIN";

type User = {
  id: string;
  username: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};

export default function UsersAdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Create form
  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "USER" as Role,
  });

  // Edit form
  const [editOpen, setEditOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
    role: "USER" as Role,
    password: "", // optional
  });

  // Delete confirmation
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Search & filter
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "ALL">("ALL");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      const json = await res.json();
      if (json.success) {
        setUsers(json.data || []);
      } else {
        toast.error(json.error || "Failed to load users");
      }
    } catch (err) {
      toast.error("Network error while loading users");
    } finally {
      setLoading(false);
    }
  };

  // ── CREATE USER ─────────────────────────────────────────────────────
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.username || !createForm.email || !createForm.password) {
      return toast.error("All fields are required");
    }

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });

      const json = await res.json();

      if (json.success) {
        toast.success("User created successfully");
        setCreateOpen(false);
        setCreateForm({ username: "", email: "", password: "", role: "USER" });
        fetchUsers();
      } else {
        toast.error(json.error || "Failed to create user");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  // ── EDIT USER ───────────────────────────────────────────────────────
  const handleEditClick = (user: User) => {
    setEditUser(user);
    setEditForm({
      username: user.username,
      email: user.email,
      role: user.role,
      password: "",
    });
    setEditOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUser) return;

    try {
      const payload: {
        id: string;
        username: string;
        email: string;
        role: User["role"];
        password?: string;
      } = {
        id: editUser.id,
        username: editForm.username,
        email: editForm.email,
        role: editForm.role,
      };

      if (editForm.password.trim()) {
        payload.password = editForm.password.trim();
      }

      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (json.success) {
        toast.success("User updated successfully");
        setEditOpen(false);
        setEditUser(null);
        fetchUsers();
      } else {
        toast.error(json.error || "Failed to update user");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  // ── DELETE USER ─────────────────────────────────────────────────────
  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;

    try {
      const res = await fetch(`/api/admin/users?id=${userToDelete.id}`, {
        method: "DELETE",
      });

      const json = await res.json();

      if (json.success) {
        toast.success("User deleted successfully");
        setDeleteOpen(false);
        setUserToDelete(null);
        fetchUsers();
      } else {
        toast.error(json.error || "Failed to delete user");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  // ── FILTERED USERS ──────────────────────────────────────────────────
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === "ALL" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  if (loading) {
    return <div className="p-8 text-center">Loading users...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Users Management</h2>

        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New User</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <Label>Username</Label>
                <Input
                  value={createForm.username}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, username: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={createForm.email}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, email: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={createForm.password}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, password: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label>Role</Label>
                <Select
                  value={createForm.role}
                  onValueChange={(v: Role) =>
                    setCreateForm({ ...createForm, role: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                    <SelectItem value="USER">User</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full">
                Create User
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1">
          <Label className="mb-1.5 block">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by username or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="min-w-[180px]">
          <Label className="mb-1.5 block">Role</Label>
          <Select
            value={roleFilter}
            onValueChange={(v: Role | "ALL") => setRoleFilter(v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="All roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Roles</SelectItem>
              <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
              <SelectItem value="ADMIN">Admin</SelectItem>
              <SelectItem value="USER">User</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Username</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.username}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.role === "SUPER_ADMIN"
                          ? "bg-purple-100 text-purple-800"
                          : user.role === "ADMIN"
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {user.role}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditClick(user)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => handleDeleteClick(user)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div>
              <Label>Username</Label>
              <Input
                value={editForm.username}
                onChange={(e) =>
                  setEditForm({ ...editForm, username: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={editForm.email}
                onChange={(e) =>
                  setEditForm({ ...editForm, email: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label>Role</Label>
              <Select
                value={editForm.role}
                onValueChange={(v: Role) =>
                  setEditForm({ ...editForm, role: v })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                  <SelectItem value="USER">User</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>New Password (optional)</Label>
              <Input
                type="password"
                value={editForm.password}
                onChange={(e) =>
                  setEditForm({ ...editForm, password: e.target.value })
                }
                placeholder="Leave blank to keep current"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{userToDelete?.username}</strong>?<br />
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
