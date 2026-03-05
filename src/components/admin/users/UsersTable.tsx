'use client'

import { changeRolUser } from "@/src/actions/auth/changeRolUser"
import type { User } from "@/src/interfaces/usersInterface"

interface Props {
    users: User[]
}

export const UsersTable = ({ users }: Props) => {

    return (
        <div className="mb-10">
            <table className="min-w-full">
                <thead className="bg-gray-200 border-b">
                    <tr>
                        <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                            Email
                        </th>
                        <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                            Nombre completo
                        </th>
                        <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                            Rol
                        </th>
                        <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                            Actualizar Rol
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user) => (
                            <tr
                                key={user.id}
                                className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100"
                            >
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.email}</td>
                                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                                    {user.name}
                                </td>
                                <td className="flex items-center text-sm  text-gray-900 font-light px-6 py-4 whitespace-nowrap">

                                    <span className='mx-2 text-green-800'>{user.role}</span>
                                </td>
                                <td className="text-sm text-gray-900 font-light px-6 ">
                                    <select
                                        value={user.role}
                                        onChange={(e)=> changeRolUser(user.id, e.target.value)}
                                        className="border p-2 rounded-lg"
                                    >
                                        <option value="admin">Administrador</option>
                                        <option value="user">Usuario</option>
                                    </select>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
