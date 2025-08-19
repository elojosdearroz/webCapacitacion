"use client";
import React from 'react';
import { Menubar } from 'primereact/menubar';
import { MenuItem } from 'primereact/menuitem';
import { Badge } from 'primereact/badge';

export default function Navbar() {
    const itemRenderer = (item) => (
        <a href={item.href || ''}  className="flex align-items-center p-menuitem-link">
            <span className={item.icon} />
            <span className="mx-2">{item.label}</span>
            {item.badge && <Badge className="ml-auto" value={item.badge} />}
            {item.shortcut && <span className="ml-auto border-1 surface-border border-round surface-100 text-xs p-1">{item.shortcut}</span>}
        </a>
    );
    const items: MenuItem[] = [
        {
            label: 'Inicio',
            icon: 'pi pi-home',
            command: () => {
      document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" });
    }
        },
        {
            label: 'Capacitate',
            icon: 'pi pi-book',
            command: () => {
      document.getElementById("capacitaciones")?.scrollIntoView({ behavior: "smooth" });
    }
        },
        
        {
            //label: 'Jurado3',
            //icon: 'pi pi-clipboard',
            //template: itemRenderer
        }
    ];

    const end = <img alt="logo" src="/escudoBolivia.png" 
    className="h-15"/>

    return (
        <div className="card fixed top-0 w-full z-10">
            <Menubar model={items} end={end} style={{borderRadius:0}}/>
        </div>
    )
}
        