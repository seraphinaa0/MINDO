import type { ReactNode } from 'react';

export function Button({children,onClick,secondary=false,className='',disabled=false}:{children:ReactNode;onClick?:()=>void;secondary?:boolean;className?:string;disabled?:boolean}){return <button type="button" className={`${secondary?'button secondary':'button'} ${className}`} onClick={onClick} disabled={disabled}>{children}</button>}
export function Progress({value}:{value:number}){return <div className="progress-track"><span style={{width:`${value}%`}}/></div>}

export function PageTitle({title,subtitle,icon}:{title:string;subtitle:string;icon?:ReactNode}){return <div className="page-heading"><div><div className="title-icon">{icon}</div><h1>{title}</h1><p>{subtitle}</p></div></div>}
