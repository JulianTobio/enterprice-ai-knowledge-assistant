import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery"
import { IAssistantResponse, IDocumentReference } from "@/interfaces/IAssistantResponse"
import { Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Stack, Typography } from "@mui/material"
import { useDownloadDocument } from "@/hooks/documentsHooks"
import { useEffect, useState } from "react"

export interface ChatCardProps {
  query: IAssistanceQuery,
  response: IAssistantResponse
}

export default function ChatCard({query, response}: ChatCardProps) {

  const { downloadDocument, data: documentBlob } = useDownloadDocument();
  const [ openDialog, setOpenDialog ] = useState<boolean>(false);
  const [ selectedReference, setSelectedReference ] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (documentBlob) {
      const objectUrl = URL.createObjectURL(documentBlob);

      // Open in a new tab
      const newTab = window.open(objectUrl, '_blank');

      // Clean up memory after the tab loads
      if (newTab) {
        newTab.onload = () => URL.revokeObjectURL(objectUrl);
      }
    }
  }, [documentBlob]);

  const handleOpenFile = () => {
    if (selectedReference) {
      downloadDocument(selectedReference);
    }
  }

  const handleReferenceClicked = (reference_id: number) => {
    setSelectedReference(reference_id);
    setOpenDialog(true);
  }

  const handleCloseDialog = () => {
    setSelectedReference(undefined);
    setOpenDialog(false);
  }

  const filteredReferences = Array.from(
    new Map(response.references.map((doc) => [doc.file_id, doc])).values()
  );

  return(
    <Card>
      <CardContent>
        
        <Typography gutterBottom sx={{ color: 'text.secondary' }} variant="subtitle1">
          {query.conntent}
        </Typography>

        <Divider sx={{ marginBottom: 1 }} />
    
        <Typography variant="body1">
          {response.content}
        </Typography>

        {filteredReferences.length > 0 &&

          <>

            <Divider sx={{ marginTop: 2, marginBottom: 2 }} />
            
            <Typography sx={{ textTransform: "uppercase", fontWeight: 600 }}>Referencias</Typography>
            <Stack spacing={1} sx={{ width: "fit-content", marginTop: 1 }}>
              
              { filteredReferences.map((reference, idx) => (
                <Chip variant="outlined" color="info" size="small" label={reference.file} key={`reference_${idx}`} onClick={() => handleReferenceClicked(reference.file_id)} />
              ))}
            
            </Stack>

            <Dialog
              open={openDialog}
              maxWidth="md"
              fullWidth={true}
            >
              <DialogTitle>Referencias del documento</DialogTitle>
              <DialogContent>
                <Box>
                  <Stack spacing={4}>
                    {response.references.map((reference, idx) => (
                      <Box key={`reference_${idx}`} sx={{ display: `${reference.file_id === selectedReference ? 'block' : 'none'}` }}>
                          <Typography sx={{ filter: 'blur(5px)', userSelect: 'none', display: 'inline' }}>
                            Principio de la referencia 
                          </Typography>
                          <Typography variant="body1" component="blockquote" sx={{ display: 'inline' }}>
                            {reference?.quote}
                          </Typography>
                          <Typography sx={{ filter: 'blur(5px)', userSelect: 'none', display: 'inline' }}>
                            fin de la referencia.
                          </Typography>
                          <Divider sx={{ marginTop: 2 }}>
                            <Chip size="small" label={`Pagina ${reference.page}`}></Chip>
                          </Divider>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </DialogContent>
              <DialogActions sx={{marginTop: 2, marginBottom: 2}}>
                <Button variant="text" color="secondary" onClick={() => handleCloseDialog()}>Cerrar</Button>
                <Button variant="text" color="primary" onClick={() => handleOpenFile()}>Ver Documento</Button>
              </DialogActions>
            </Dialog>
          
          </>
            
        }
        
      </CardContent>
    </Card>
  )
}