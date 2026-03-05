
import { getAllUsers } from '@/src/actions/auth/getAllUsers';
import { UsersTable } from '@/src/components/admin/users/UsersTable';
import Title from '@/src/components/title/Title';
import type { User } from '@/src/interfaces/usersInterface';
import { redirect } from 'next/navigation';

export default async function OrdersPage() {

    const { success, users = [] as User[] } = await getAllUsers();
    if (!success) {
        redirect('auth/login')
    }

    return (
        <>
            <Title title="Bienvenido al Panel Administrativo" subtitle='Todos Los Usuarios' />

            <UsersTable users={users} />
        </>
    );
}