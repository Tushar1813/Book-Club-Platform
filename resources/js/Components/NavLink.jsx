import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-semibold leading-5 transition duration-150 ease-in-out focus:outline-none ' +
                (active
                    ? 'border-indigo-600 text-indigo-700 focus:border-indigo-800 dark:border-indigo-400 dark:text-indigo-300'
                    : 'border-transparent text-gray-700 hover:border-indigo-400 hover:text-indigo-600 focus:border-gray-300 focus:text-gray-800 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400') +
                className
            }
        >
            {children}
        </Link>
    );
}
