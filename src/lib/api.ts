import type { Post } from "@/types";

const API_BASE = "https://jsonplaceholder.typicode.com";

/**
 * Fetch all posts with ISR caching (revalidate every hour).
 */
export async function getPosts(): Promise<Post[]> {
    const res = await fetch(`${API_BASE}/posts`, {
        next: { revalidate: 3600 },
    });

    if (!res.ok) {
        throw new Error(`Failed to fetch posts: ${res.status} ${res.statusText}`);
    }

    const posts: Post[] = await res.json();
    // Return first 12 for a clean grid
    return posts.slice(0, 12);
}

/**
 * Fetch a single post by its ID.
 * Returns null if not found.
 */
export async function getPost(id: number): Promise<Post | null> {
    const res = await fetch(`${API_BASE}/posts/${id}`, {
        next: { revalidate: 3600 },
    });

    if (res.status === 404) {
        return null;
    }

    if (!res.ok) {
        throw new Error(`Failed to fetch post ${id}: ${res.status} ${res.statusText}`);
    }

    return res.json();
}
