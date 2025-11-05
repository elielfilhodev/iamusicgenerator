// Dados mockados para desenvolvimento e testes sem banco de dados

export const mockUser = {
    id: "mock-user-123",
    name: "Usuário Teste",
    email: "teste@exemplo.com",
    createdAt: new Date("2024-01-15").toISOString(),
    tracksCount: 5,
    paidTracksCount: 2,
};

export const mockTracks = [
    {
        id: "track-1",
        title: "Música Eletrônica Animada",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        duration: 180,
        createdAt: new Date("2024-01-20").toISOString(),
        paymentStatus: "paid",
    },
    {
        id: "track-2",
        title: "Jazz Suave para Relaxar",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        duration: 240,
        createdAt: new Date("2024-01-19").toISOString(),
        paymentStatus: "pending",
    },
    {
        id: "track-3",
        title: "Rock Energético",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        duration: 200,
        createdAt: new Date("2024-01-18").toISOString(),
        paymentStatus: "paid",
    },
    {
        id: "track-4",
        title: "Música Clássica Orquestral",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        duration: 300,
        createdAt: new Date("2024-01-17").toISOString(),
        paymentStatus: "pending",
    },
    {
        id: "track-5",
        title: "Hip Hop Moderno",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        duration: 220,
        createdAt: new Date("2024-01-16").toISOString(),
        paymentStatus: "pending",
    },
];

export function getMockTrack(id: string) {
    return mockTracks.find((track) => track.id === id);
}

export function generateMockTrack(prompt: string) {
    const timestamp = Date.now();
    return {
        id: `mock-track-${timestamp}`,
        title: `Música gerada - ${new Date().toLocaleDateString("pt-BR")}`,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        duration: 120,
        previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    };
}

