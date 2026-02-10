import { redirect } from 'next/navigation';

type Props = {
  searchParams: Promise<{ maker?: string }>;
};

export default async function Screen1({ searchParams }: Props) {
  const { maker } = await searchParams;

  async function selectMaker(formData: FormData) {
    'use server';
    const selectedMaker = formData.get('maker') as string;
    redirect(`/wizard/models?maker=${selectedMaker}`);
  }

  const makers = ['Toyota', 'Kia'];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Select Car Maker</h1>
      <form action={selectMaker}>
        <div style={{ marginTop: '20px' }}>
          {makers.map((option) => (
            <button
              key={option}
              type="submit"
              name="maker"
              value={option}
              style={{
                padding: '10px 20px',
                margin: '5px',
                border: '2px solid black',
                background: maker === option ? '#007bff' : 'white',
                color: maker === option ? 'white' : 'black',
                cursor: 'pointer',
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
