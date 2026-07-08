interface ContainerProps {
  title: string;
}

export default function Container({ title }: ContainerProps) {
  return (
    <>
      <div className="container">
        <h1 className="text-4xl">{title}</h1>
        <h2 className="text-2xl">Subtitle</h2>
        <p className="text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean cursus
          leo nec semper ornare. Vestibulum vulputate, magna vel feugiat
          consequat, leo justo bibendum massa, eu interdum justo est vitae dui.
          Suspendisse potenti. Pellentesque non odio ante. Vestibulum urna elit,
          dictum ac nisi eget, faucibus convallis neque. Donec posuere sapien
          vel ullamcorper molestie. In auctor mattis turpis, sed porttitor
          sapien suscipit sed. Pellentesque sagittis a magna eu tempus.
          Curabitur sodales ornare orci vel condimentum. Nulla elementum eros et
          felis sodales efficitur. Nunc erat orci, pretium nec ornare sit amet,
          volutpat sit amet lorem. Cras justo sapien, maximus et hendrerit eu,
          facilisis ut ex. Curabitur id purus vulputate, interdum eros eu,
          tincidunt magna. Mauris ullamcorper neque in lacus lacinia maximus.
          Orci varius natoque penatibus et magnis dis parturient montes,
          nascetur ridiculus mus.{" "}
        </p>
      </div>
    </>
  );
}
