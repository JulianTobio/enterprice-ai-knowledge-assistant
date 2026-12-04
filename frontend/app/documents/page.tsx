'use client'

import DriveFolderUploadIcon from '@mui/icons-material/DriveFolderUpload';
import { Box, Button, Chip, Divider, LinearProgress, Stack, styled, Typography } from "@mui/material";
import { useEffect } from 'react';
import Image from 'next/image';
import { Refresh } from '@mui/icons-material';
import { useDownloadDocument, useLoadDocuments, useUploadDocument } from '@/hooks/documentsHooks';
import { useAuth } from '@/context/authContext'; 

export default function Documents() {

  const { loadDocuments, isLoading: loading, data: documents } = useLoadDocuments();
  const { downloadDocument, data: documentBlob } = useDownloadDocument();
  const { uploadDocument, data: newDocument, isLoading: uploading } = useUploadDocument();
  const { usuario, isAdmin } = useAuth();

  
  useEffect(() => {
    loadDocuments();
  }, []);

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

  useEffect(() => {
    if (newDocument) {
      loadDocuments();
    }
  }, [newDocument]);

  const VisuallyHiddenInput = styled('input')({
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  const refresh = async () => {
    loadDocuments();
  }

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      uploadDocument(files);
    }
  }

  const handleOpenFile = (file_id: number) => {
    if (file_id > 0) {
      downloadDocument(file_id);
    }
  }

  return (
    <Box sx={{ mt: 1.5, ml: 0.5, mr: 0.5 }}>
      
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', backgroundColor: 'primary.light', padding: 1, borderRadius: '5px 5px 0 0' }}>
        <Typography sx={{ color: 'primary.contrastText' }} variant="h6">Documentos</Typography>
        <Button
          variant="contained"
          disableElevation
          sx={{ minWidth: '3rem', marginLeft: 'auto', padding: '8px', '& > span': { margin: 0 } }}
          size='medium'
          onClick={refresh}
          startIcon={ <Refresh  /> } 
        />

        { isAdmin &&

          <Button
            component="label"
            role={undefined}
            variant="contained"
            disableElevation
            startIcon={ <DriveFolderUploadIcon  /> }
            sx={{ minWidth: '3rem', ml: 1, padding: '8px', '& > span': { margin: 0 } }}
            size='medium'
          >
            <VisuallyHiddenInput
              type="file"
              onChange={(event) => handleFileUpload(event.target.files)}
            />
          </Button>

        }
      </Box>

      { loading || uploading ? 
      
        <LinearProgress sx={{ marginTop: 0.5 }} aria-label="Loading…" />

        :

        <Box sx={{ width: '100%', marginTop: 1 }}/>
      
      }

      <Stack
          divider={<Divider flexItem />}
          spacing={1}
          >

          {documents?.map((document, idx) => (
            
            <Box key={`document-${idx}`} sx={{ display: 'flex', alignItems: 'center', padding: 1}}>

              <Image src={'/pdf-svgrepo-com.svg'} alt='file-type' width={32} height={32} />

              <Typography sx={{ ml: 1 }} variant="subtitle1">{document.file_name}</Typography>

              <Stack direction="row" spacing={1} sx={{ marginLeft: 'auto' }}>

                { isAdmin &&

                  <Box>

                    { document.status === 'UPLOADED' && <Chip label="Cargado" color="primary" variant="outlined" /> }

                    { document.status === 'PROCESSED' && <Chip label="Procesado" color="success" /> }

                    { document.status === 'PROCESSING' && <Chip label="Procesando" color="info" variant="outlined" /> }

                    { document.status === 'ERROR' && <Chip label="Error" color="error" /> }
                  
                  </Box>

                }

                { usuario &&
                
                  <Button onClick={() => handleOpenFile(document.id) }>View</Button>

                }

              </Stack>

            </Box>

          ))}
          
        </Stack>

    </Box>
  )
}