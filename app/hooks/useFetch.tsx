import React from "react";


const useFetch = () => {
    const [data, setData] = React.useState<string[] | null>(null);
    const [carregando, setCarregando] = React.useState<boolean>(false);
    const [error, setError] = React.useState<null | string>(null);

   const handleFetch = React.useCallback(async (url: string, options: RequestInit) => {
    let resposta;
    let json;
    try {
        setError(null);
        setCarregando(true);
        resposta = await fetch(url, options);
        json = await resposta.json();
        setCarregando(false);
    } catch (erro) {
        json = null;
        setError("Erro ao buscar os dados");
    } finally {
        setData(json);
        setCarregando(false);
        return {resposta, json};
    }

}, []);

    return { data, carregando, error, handleFetch };
};

export default useFetch;