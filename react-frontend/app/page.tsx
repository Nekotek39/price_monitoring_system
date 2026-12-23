import Form from "next/form";

export default function Home() {
  return (
    <div>
      <Form action="/search" className="p-2 m-2 grid grid-cols-1 col-span-full gap-1 place-items-center">
        <div>
          <input type="text" name="q" placeholder="Search for products..." className="border border-gray-300 rounded-md px-4 py-2 mr-2" />
        </div>
        <br />
        <div>
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-300 text-white py-2 text-xl px-4 rounded-md">Szukaj</button>
        </div>
      </Form>
    </div>
  );
}
