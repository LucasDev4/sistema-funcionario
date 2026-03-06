import { useEffect, useState } from "react";
// Componentes visuais do MUI
import { Container, Typography, Paper, TextField } from "@mui/material";
// Componente de tabela avançada
import { DataGrid } from "@mui/x-data-grid";

function Funcionarios() {

    // Estado que armazena os dados vindos do backend
    const [funcionarios, setFuncionarios] = useState([]);

    // Estado para armazenar o texto digitado na busca
    const [busca, setBusca] = useState("");

    // useEffect executa quando o componente carrega
    // Faz a requisição para o Spring Boot
    useEffect(() => {
        fetch("http://localhost:8080/api/funcionarios")
            .then((res) => res.json())
            .then((data) => setFuncionarios(data));
    }, []);

    // Filtro de busca pelo nome do funcionário
    const funcionariosFiltrados = funcionarios.filter((funcionario) =>
        funcionario.nome.toLowerCase().includes(busca.toLowerCase())
    );

    // Definição das colunas da DataGrid
    const columns = [
        { field: "id", headerName: "ID", flex: 1 },
        { field: "nome", headerName: "Nome", flex: 2 },
        { field: "cargo", headerName: "Cargo", flex: 2 },
        {
            field: "salario",
            headerName: "Salário",
            flex: 1,
            valueFormatter: (params) =>
                `R$ ${(params.value ?? 0).toLocaleString("pt-BR", {
                    minimumFractionDigits: 2
                })}`
        }
    ];

    return (
        <Container>

            {/* Título da página */}
            <Typography variant="h4" sx={{ mt: 4 }}>
                Lista de Funcionários
            </Typography>

            {/* Campo de busca */}
            <TextField
                label="Buscar por nome"
                variant="outlined"
                fullWidth
                sx={{ my: 2 }}
                onChange={(e) => setBusca(e.target.value)}
            />

            {/* Paper cria efeito de cartão na tabela */}
            <Paper sx={{ height: 400 }}>
                <DataGrid
                    rows={funcionariosFiltrados}
                    columns={columns}
                    pageSize={5}
                    rowsPerPageOptions={[5, 10]}
                    getRowId={(row) => row.id}
                />
            </Paper>

        </Container>
    );
}

export default Funcionarios;