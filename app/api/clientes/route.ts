import { NextResponse } from 'next/server';

export async function GET() {
  const clientes = [
    {
      src: "/clientes/cliente1.png",
      alt: "cliente1",
    },
    {
      src: "/clientes/cliente2.png",
      alt: "cliente2",
    },
    {
      src: "/clientes/cliente3.png",
      alt: "cliente3",
    },
    {
      src: "/clientes/cliente4.png",
      alt: "cliente4",
    },
    {
      src: "/clientes/cliente5.png",
      alt: "cliente5",
    },
    {
      src: "/clientes/cliente6.png",
      alt: "cliente6",
    },
    {
      src: "/clientes/cliente7.png",
      alt: "cliente7",
    },
  ];

  return NextResponse.json(clientes);
}
