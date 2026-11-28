import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
export default function Button({children,to,variant='dark',className='',...props}){
 const cls=`btn btn-${variant} ${className}`;
 return to?<Link to={to} className={cls} {...props}>{children}<ArrowUpRight size={15}/></Link>:<button type="button" className={cls} {...props}>{children}<ArrowUpRight size={15}/></button>;
}
