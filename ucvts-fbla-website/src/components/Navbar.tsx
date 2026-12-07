import Link from 'next/link';
import { pageInfo } from './pageInfo';

export default function Navbar() {
    return(
        <nav>
            <div id="nav-links">
                {
                    Object.entries(pageInfo).map(([name, pageURL]) => (
                        <Link key={pageURL} href={pageURL} className="hover:yellow-underline focus:yellow-underline">{name}</Link>
                    ))
                }
            </div>
        </nav>
    )
}