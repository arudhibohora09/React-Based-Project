import React from 'react'
import {Link} from 'react-router-dom'

export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src="https://images.unsplash.com/photo-1501686637-b7aa9c48a882?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2hpbGQlMjBjYXJlfGVufDB8fDB8fHww"
                            alt="image"
                        />
                    </div>
                    <div className="max-w-4xl mx-auto mt-10 px-4">
  {/* Card */}
  <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
    <h2 className="text-lg font-semibold text-teal-600 mb-2">
      Why choose Ankur The Sprouts Preschool?
    </h2>
    <p className="text-orange-700">
      At Ankur The Sprouts Preschool, we provide a nurturing and safe environment where every child can grow, explore, and learn with joy. Our experienced educators focus on holistic development, combining play-based learning, creativity, and early academic skills. We prioritize social, emotional, and physical growth, ensuring that each child feels valued, confident, and loved.
    </p>
  </div>

  {/* Another Card */}
  <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
    <h2 className="text-lg font-semibold text-teal-600 mb-2">
      What programs do you offer for children?
    </h2>
    <p className="text-orange-700">
      We offer age-appropriate programs including toddler care, preschool, and pre-kindergarten. Each program is designed to foster curiosity, creativity, and early learning skills through play, interactive activities, and social interaction.
    </p>
    
  </div>
  
  
 <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
    <h2 className="text-lg font-semibold text-teal-600 mb-2">
      How does Ankur The Sprouts Preschool make learning fun for children?
    </h2>
    <p className="text-orange-700">
      At Ankur, learning is an adventure! We blend play-based activities, creative arts, music, and hands-on experiments to make every day exciting. Children learn through exploration, games, and storytelling, which not only develops skills but also fosters curiosity, imagination, and a lifelong love for learning.
    </p>
  </div>


</div>

                </div>
            </div>
        </div>
    );
}