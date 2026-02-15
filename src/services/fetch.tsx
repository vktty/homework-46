export enum HttpMethod {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    DELETE = 'DELETE'
}

type FetchParams = {
    url: string,
    method: HttpMethod,
    body?: any
}

export interface Post {
    id: number,
    userId: number,
    title: string,
    completed: boolean
}

export const dataFetcher = async({ url, method, body }: FetchParams): Promise<Post[]> => {
    try {
        const response = await fetch(url,
            {
                method,
                body: JSON.stringify(body),
                headers: { 'Content-type': 'application/json; charset=UTF-8' },

            }
        )
        if (!response.ok) throw new Error('Failed to fetch')

        const result = await response.json()


        return result

    } catch (error: any) {
        throw new Error('Something went wrong while fetching');
    }
}
