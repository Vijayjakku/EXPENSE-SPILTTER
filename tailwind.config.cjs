// tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6fbff",100:"#eaf7ff",200:"#cbeeff",300:"#9bdcff",
          400:"#5fbfff",500:"#229fff",600:"#1b7fd8",700:"#145fa3",
          800:"#0d3f6f",900:"#071f3a"
        },
        accent: {
          50:"#fff8f6",100:"#ffede6",200:"#ffd1c0",300:"#ffb089",400:"#ff8a4d",500:"#ff6b24"
        }
      }
    }
  },
  plugins: [],
};
