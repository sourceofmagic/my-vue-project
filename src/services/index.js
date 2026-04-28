export async function getArticles(controller)
    {
        const timeoutSignal = AbortSignal.timeout(5000);

        const response = await fetch('http://localhost:10000/articles', {
            signal: AbortSignal.any([controller.signal, timeoutSignal])
        });
        return response;
    }