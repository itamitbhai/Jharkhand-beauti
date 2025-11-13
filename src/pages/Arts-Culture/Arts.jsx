import React from "react";
import Art1 from "../../assets/Art1.jpg"
import Art2 from "../../assets/Art2.jpg"
import Art3 from "../../assets/Art3.jpg"
import Art4 from "../../assets/Art4.jpg"
import Flok from "../../assets/Folk.jpg"
import Flok2 from "../../assets/Flok2.jpg"
import Ethnic from "../../assets/Ethnic.jpg"
import Copper from "../../assets/Copper.jpg"
import Jhumair from "../../assets/Jhumair.jpg"
import Jadopatia from "../../assets/Jadopatia.jpg"
import Kohvar from "../../assets/Kohvar.jpg"

const sections = [
  {
    title: "Jharkhand: Repository of Ethnic Cultures",
    text: `The cultural mosaic of Jharkhand was dreamt about, shaped and polished by generations 
    of communities, which have inhabited this land since time immemorial. From the legendary 
    Asurs and Santhals, to the Banjara, Bihor, Chero, Gond, Ho, Khond, Lohra, Mai Pahariya, 
    Munda, Oraon, Kol or Kawar-over thirty-two tribal groups (28% of the total population 
    of the state), have left their impression on the culture of the region.`,
    image: Ethnic,
  },
  {
    title: "Karma and Sarhul",
    text: `Sarhul is a vibrant and deeply 
    significant festival celebrated by the tribal communities 
    of Jharkhand. The name "Sarhul" is derived from the "Sar" (Sal) tree and "hul,"
     which can mean "revolution" or "the beginning of the year." It is a spring festival that marks
     the commencement of the new year and the celebration of nature.. Karam is a harvest festival where young men and women sing and 
     dance around the branch of a Karam tree, a symbol of youth and power. `,
    image: Flok,
  },
  {
    title: "Folk Dance & Music",
    text: ` The images of dances like Chhau, Paika, and Jhumair illustrate the central role of music and movement
     in Jharkhand's cultural life. Chhau is a semi-classical dance with martial roots, where performers wear elaborate
      masks and tell stories from epics. Paika is a ceremonial martial
     dance performed by men with swords and shields, and Jhumair is a popular folk 
     dance performed during harvest seasons and festivals. Together, they represent the state's vibrant and rhythmic traditions.`,
    image: Flok2,
  },
  {
    title: "Jadopatia Painting",
    text: `Found in the Dumka district, this art form is practiced by 
    a community of scroll painters known as "Jadopatia," which 
    translates to "magic painters." The artists create long narrative 
    scrolls that tell stories about creation myths, legends, and the afterlife.
     They use natural inks and colors 
    and traditionally performed their art with songs and dances..`,
    image: Jadopatia,
  },
  {
    title : "Kohvar Painting",
    text :` Meaning "bridal room," this art is also a matriarchal tradition practiced by women in Hazaribagh.
     It is created on the walls of the bridal chamber during marriage ceremonies. The paintings, often monochrome, 
     use motifs of animals, plants, and other natural
     elements to symbolize fertility and a prosperous married life.`,
    image :Kohvar,
  },
  {
    title: "Jhumair",
    text : `A popular folk dance performed by both men and women during festivals and harvest seasons. The dancers form a circle, holding hands and moving
     to the rhythmic beats of the dhol and mandar. There are different varieties, 
    such as Mardani Jhumair (for men) and Janani Jhumair (for women).`,
    image: Jhumair,
  }
];

const ArtsAndCulture = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6 lg:px-20">

      <section className="py-16 px-6 lg:px-20 bg-amber-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Image Collage */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          <img
            src={Art1}
            alt="Art 1"
            className="w-full h-full object-cover rounded-xl shadow-lg"
          />
          <img
            src={Art4}
            alt="Art 2"
            className="w-full h-full object-cover rounded-xl shadow-lg"
          />
          <img
            src={Art2}
            alt="Art 3"
            className="w-full h-full object-cover rounded-xl shadow-lg"
          />
          <img
            src={Art3}
            alt="Art 4"
            className="w-full h-full object-cover rounded-xl shadow-lg"
          />
         
        </div>

        {/* Right Side - Text */}
        <div>
          <h2 className="text-4xl font-bold text-amber-700 mb-6">
            Celebrate Arts & Culture
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Arts and culture connect us to our heritage, inspire creativity, and
            bring communities together. They enrich our lives, preserve history,
            and foster understanding across generations.
          </p>
        </div>
      </div>
    </section>

        <section className="py-16 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Image */}
        <div className="w-full h-64 lg:h-96 overflow-hidden rounded-2xl shadow-lg">
          <img
            src={Copper}
            alt="Arts and Culture"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side - Text */}
        <div>
          <h2 className="text-4xl font-bold text-amber-700 mb-6">
            Why Arts & Culture Are Important
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Arts and culture are essential because they preserve history, foster
            creativity, and bring communities together. They enrich education,
            inspire innovation, and promote emotional well-being by connecting
            people to their heritage and to each other.
          </p>
        </div>
      </div>
    </section>
      {sections.map((section, index) => (
        <div
          key={index}
          className={`flex flex-col md:flex-row items-center gap-8 mb-16 ${
            index % 2 !== 0 ? "md:flex-row-reverse" : ""
          }`}
        >
          <div className="md:w-2/3">
            <h2 className="text-2xl md:text-3xl font-bold text-red-700 mb-4">
              {section.title}
            </h2>
            <p className="text-gray-700">{section.text}</p>
          </div>
          <div className="md:w-1/3 flex justify-center">
            <img
              src={section.image}
              alt={section.title}
              className="rounded-full w-64 h-64 object-cover border-4 border-yellow-400"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArtsAndCulture;
