import {FaBus} from 'react-icons/fa';

export default function Logo({className = ''}: {className?: string}) {
    return (
        <span className={`flex items-center gap-2 font-bold tracking-tight ${className}`}>
            <FaBus className="text-amber-500" />
            Chihuahueños
        </span>
    );
}
