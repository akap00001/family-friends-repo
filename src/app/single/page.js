import DogTag from "@/app/components/DogTag";

export default function Single({ image }) {
  return (
    <section>
      <DogTag />

      <div className="text">
        <h1>Affenpinscher</h1>
        <ul>
          <li>Confident</li>
          <li>Alert</li>
          <li>Playful</li>
          <li>Loyal</li>
        </ul>

        <div>
          <h4>Breed description</h4>
          <p>Small, sturdy toy breed with a distinctive monkey-like expression and shaggy, wiry coat. Known for its confident, terrier-like personality despite its small size.</p>
        </div>

        <div>
          <h4>Breed history</h4>
          <p>Originating in 17th-century Germany, bred down from larger terriers to be skilled ratters in homes, kitchens and stables. Refined in Munich and Berlin, recognized by AKC in 1936. Name translates to 'monkey-like terrier</p>
        </div>
      </div>
    </section>
  );
}
