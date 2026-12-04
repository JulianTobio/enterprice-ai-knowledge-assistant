'use client'

import { Box, Button, ButtonGroup, Menu, MenuItem, Stack, TextField, Tooltip } from "@mui/material";
import { Settings } from '@mui/icons-material';
import { SubmitEvent, useEffect, useState } from 'react';
import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { IAssistantResponse } from "@/interfaces/IAssistantResponse";
import ChatCard from "@/components/chat/chatCard";
import ChatCardSkeleton from "@/components/chat/chatCardSkeleton";
import { useSendRequest } from "@/hooks/chatHooks";
import { useAuth } from "@/context/authContext";

interface IUserQuery {
  query: IAssistanceQuery,
  response: IAssistantResponse
}

export default function Home() {

  const [ queries, setQueries ] = useState<IUserQuery []>([]);
  const [ searchAnchorEl, setSearchAnchorEl ] = useState<null | HTMLElement>(null);
  const [ ragSearch, setRagSearch ] = useState<boolean>(false);
  const { sendRequest, isLoading: processingRequest, data: response, request } = useSendRequest();
  const { usuario } = useAuth();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    // Prevents page reload
    event.preventDefault();
    
    // Access form data safely via currentTarget
    const formData = new FormData(event.currentTarget);
    const query = formData.get('query')?.toString();

    if (query) {
      sendRequest({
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

  const addUserQuery = (requestResponse: IAssistantResponse) => {
    if (request) {
      setQueries([...queries, {
        query: request,
        response: requestResponse
      }]);
    }
  };

  useEffect(() => {
    if (response) {
      addUserQuery(response);
    }
  }, [response]);

  const searchMenuOpen = Boolean(searchAnchorEl);

  return (
    <Box sx={{ margin: 5 }}>
      <Box sx={{ marginTop:5, marginBottom: 5 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            id="search-bar"
            variant="outlined"
            placeholder="Entre un texto para preguntar a un agente o buscar en sus documentos."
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

              { usuario ?
                
                <Button
                  type="submit"
                  variant="contained"
                  disabled={processingRequest}
                  sx={{ width: 120 }}
                  >{`${ragSearch ? 'Buscar' : 'Preguntar'}`}
                </Button>

              :
                <Tooltip title="Debe iniciar sesión para realizar consultas.">
                  <span>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={true}
                      sx={{ width: 120 }}
                      >{`${ragSearch ? 'Buscar' : 'Preguntar'}`}
                    </Button>
                  </span>
                </Tooltip>
              
              }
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
      

      { processingRequest && request &&
        
        <Box sx={{ marginBottom: 2 }}>
          <ChatCardSkeleton request={request.conntent} />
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
