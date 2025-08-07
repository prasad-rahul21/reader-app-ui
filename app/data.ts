export interface Article {
    id: string;
    title: string;
    summary: string;
    content: string;
    image?: string;
}

export const articles: Article[] = [
    {
        id: '1',
        title: 'The Future of AI',
        summary: 'Exploring the rapid advancements in artificial intelligence and its potential impact on society.',
        content: 'Artificial intelligence (AI) is a branch of computer science that deals with the creation of intelligent agents, which are systems that can reason, learn, and act autonomously. The field has seen exponential growth in recent years, with breakthroughs in machine learning, natural language processing, and computer vision. This article delves into the latest trends, the ethical considerations, and what the future may hold for AI.',
        image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
        id: '2',
        title: 'Healthy Eating Habits',
        summary: 'Discover simple tips and tricks for maintaining a healthy and balanced diet every day.',
        content: 'A healthy diet is essential for good health and nutrition. It protects you against many chronic noncommunicable diseases, such as heart disease, diabetes and cancer. Eating a variety of foods and consuming less salt, sugars and saturated and industrially-produced trans-fats, are essential for healthy diet. This guide provides practical advice on how to make healthier food choices.',
        image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
        id: '3',
        title: 'The Rise of Remote Work',
        summary: 'How the pandemic has reshaped the modern workplace and the benefits of working from home.',
        content: 'The COVID-19 pandemic has accelerated the trend of remote work, forcing many companies to adapt to a new way of operating. This shift has brought both opportunities and challenges. Increased flexibility and autonomy are significant benefits, but maintaining company culture and avoiding burnout are critical concerns. We explore the tools, strategies, and long-term implications of this work revolution.',
        image: 'https://images.unsplash.com/photo-1589994237527-2b8151d6c34e?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
        id: '4',
        title: 'Understanding Blockchain',
        summary: 'A beginner-friendly explanation of blockchain technology and its most popular application, cryptocurrency.',
        content: 'Blockchain is a decentralized, distributed, and oftentimes public, digital ledger consisting of records called blocks that is used to record transactions across many computers so that any involved block cannot be altered retroactively, without the alteration of all subsequent blocks. This technology is the foundation of cryptocurrencies like Bitcoin and has the potential to disrupt many industries.',
        // No image for this one to test the optional image feature
    },
    {
        id: '5',
        title: 'The Art of Mindfulness',
        summary: 'Learn how to practice mindfulness to reduce stress and improve your overall well-being.',
        content: 'Mindfulness is the practice of purposely bringing one\'s attention in the present moment without judgment, a skill one develops through meditation or other training. Practicing mindfulness can help you to manage your thoughts, feelings, and emotions, leading to a more peaceful and focused life. This article provides guided exercises to get you started on your mindfulness journey.',
        image: 'https://images.unsplash.com/photo-1597423244943-84354d14aa44?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
];
