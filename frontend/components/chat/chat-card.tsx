import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery"
import { IAssistanceResponse } from "@/interfaces/IAssistanceResponse"
import { Card, CardContent, Chip, Divider, Stack, Typography } from "@mui/material"

export interface ChatCardProps {
  query: IAssistanceQuery,
  response: IAssistanceResponse
}

export default function ChatCard({query, response}: ChatCardProps) {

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

        {response.references.length > 0 &&

          <>

            <Divider sx={{ marginTop: 2, marginBottom: 2 }} />
            
            <Typography sx={{ textTransform: "uppercase", fontWeight: 600 }}>Referencias</Typography>
            <Stack spacing={1} sx={{ width: "fit-content", marginTop: 1 }}>
              
              { response.references.map((reference, idx) => (
                <Chip variant="outlined" color="info" size="small" label={reference} key={`reference_${idx}`} />
              ))}
            
            </Stack>
          
          </>
            
        }
        
      </CardContent>
    </Card>
  )
}