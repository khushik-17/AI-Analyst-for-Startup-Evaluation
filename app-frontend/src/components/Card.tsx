
import { ReactNode } from 'react';
export default function Card({title,children,actions}:{title:string,children:ReactNode,actions?:ReactNode}){
  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl shadow p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        {actions}
      </div>
      <div>{children}</div>
    </div>
  );
}
