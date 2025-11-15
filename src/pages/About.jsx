import React from 'react'
import { Card, CardContent, CardMedia } from "@mui/material";

const About = () => {

  const owner = [
            {
                name: "Shop Owner",
                location: "Hamid Motors",
                img: "/images/profilePic.jpg",
                review:"I, the owner of Hamid Motors, ensure that we source only high‑quality and reliable car parts for our customers. Your trust is our responsibility.",
            },
    ];  

  return (
    <div className='w-full flex flex-col gap-12 p-6 pt-20 md:p-12'>
        <section className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">About Hamid Motors</h1>
            <p className="text-md leading-relaxed text-gray-600">
            Hamid Motors is your trusted destination for premium quality car parts. With
            years of experience in the automobile industry, we ensure that every product
            we sell goes through strict quality checks. Our mission is to provide durable,
            reliable, and affordable spare parts to enhance your vehicle’s performance.
            </p>
            <p className="text-md leading-relaxed text-gray-600">
            Whether you're a professional mechanic or a passionate car owner, Hamid Motors
            guarantees the best prices, genuine parts, and unmatched customer support.
            </p>
            </div>
        </section>

        <section>
            <h2 className="text-3xl font-semibold mb-6 text-center">Bussiness Owner</h2>
            <div className="grid md:grid-cols-3 gap-8">
            {owner.map((buyer, index) => (
            <Card key={index} className="rounded-2xl shadow-md p-4">
            <CardContent className="flex flex-col items-center text-center gap-4">
            <img
            src={buyer.img}
            alt={buyer.name}
            className="w-24 h-24 rounded-full object-cover shadow"
            />
            <h3 className="text-xl font-semibold">{buyer.name}</h3>
            <p className="text-sm text-gray-500">{buyer.location}</p>
            <p className="text-gray-700">“{buyer.review}”</p>
            </CardContent>
            </Card>
            ))}
            </div>
        </section>

    </div>
  )
}

export default About