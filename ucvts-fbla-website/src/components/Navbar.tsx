import Link from 'next/link';
import { pageInfo } from './pageInfo';

export default function Navbar() {
    return(
        <nav>
            {
                Object.entries(pageInfo).map(([name, pageURL]) => (
                    <Link key={pageURL} href={pageURL}>{name}</Link>
                ))
            }
        </nav>
    )
}