'use client'
import { Box, Button, ButtonGroup, Menu, MenuItem, Stack, TextField } from "@mui/material";
import { Send, Settings } from '@mui/icons-material';
import { SubmitEvent, useEffect, useState } from 'react';
import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { IAssistanceResponse } from "@/interfaces/IAssistanceResponse";
import { sendRequest } from "./actions";
import ChatCard from "@/components/chat/chat-card";
import ChatCardSkeleton from "@/components/chat/chat-card-skeleton";

interface IUserQuery {
  query: IAssistanceQuery,
  response: IAssistanceResponse
}

export default function Home() {

  const [ queries, setQueries ] = useState<IUserQuery []>([]);
  const [ currentQuery, setCurrentQuery ] = useState<IAssistanceQuery | undefined>(undefined);
  const [ searchAnchorEl, setSearchAnchorEl ] = useState<null | HTMLElement>(null);
  const [ ragSearch, setRagSearch ] = useState<boolean>(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevents page reload
    
    // Access form data safely via currentTarget
    const formData = new FormData(event.currentTarget);
    const query = formData.get('query')?.toString();

    if (query) {
      
      setCurrentQuery({
          conntent: query,
          rag: ragSearch
      });

      event.target.reset();
    }
  };

  const handleSearchMenuSelect = (rag: boolean) => {
    setRagSearch(rag);
    setSearchAnchorEl(null);
  }

  useEffect((() => {
    (async () => {
      if (currentQuery) {
        
        const response = await sendRequest(currentQuery);
        
        setQueries([...queries, {
          query: currentQuery,
          response
        }]);
        setCurrentQuery(undefined);
      }
    })();
  }), [currentQuery, queries]);

  const processingRequest = currentQuery !== undefined;
  const searchMenuOpen = Boolean(searchAnchorEl);

  return (
    <Box sx={{ margin: 5 }}>
      <Box sx={{ marginTop:5, marginBottom: 5 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            id="search-bar"
            variant="outlined"
            placeholder="Entre un texto para buscar en sus documentos."
            size="medium"
            multiline
            rows={4}
            fullWidth
            name="query"
            disabled={processingRequest}
          />
          <Box sx={{ display: "flex", marginTop: 1 }}>
            <div style={{ marginLeft: "auto" }}></div>
            <ButtonGroup>
              <Button
                type="submit"
                variant="contained"
                disabled={processingRequest}
                sx={{ width: 120 }}
                >{`${ragSearch ? 'Buscar' : 'Preguntar'}`}
              </Button>
              <Button
                size="small"
                aria-label="seleccione el tipo de busqueda"
                aria-controls={searchMenuOpen ? 'search-select-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={searchMenuOpen}
                loading={processingRequest}
                onClick={(event) => { setSearchAnchorEl(event.currentTarget) }}
              >
                <Settings />
              </Button>
            </ButtonGroup>
            <Menu
              id="search-select-menu"
              open={searchMenuOpen}
              anchorEl={searchAnchorEl}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right"
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right'
              }}
              slotProps={{
                paper: {
                  sx: {
                    marginTop: 0.5
                  }
                }
              }}
              onClose={() => { setSearchAnchorEl(null) }}
            >
              <MenuItem onClick={() => { handleSearchMenuSelect(false); }}>Preguntar</MenuItem>
              <MenuItem onClick={() => { handleSearchMenuSelect(true); }}>Buscar</MenuItem>
            </Menu>
          </Box>
        </form>
      </Box>
      

      { processingRequest &&
        
        <Box sx={{ marginBottom: 2 }}>
          <ChatCardSkeleton request={currentQuery.conntent} />
        </Box>
      
      }

      <Stack spacing={2}>

        { queries.map((_, idx, arr) => {
          const { query, response } = arr[arr.length -1 - idx];
          return(
            <Box key={`query_${idx}`}>
              <ChatCard query={query} response={response} />
            </Box>
          );
        })}

      </Stack>
      

    </Box>
  );
}
