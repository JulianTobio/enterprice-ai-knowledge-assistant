import { Card, CardContent, Divider, Skeleton, Stack, Typography } from "@mui/material";

export interface ChatCardSkeletonProps {
  request: string
}

export default function ChatCardSkeleton({request}: ChatCardSkeletonProps) {
  return (
    <Card>
      <CardContent>

        <Typography gutterBottom sx={{ color: 'text.secondary' }} variant="subtitle1">
          {request}
        </Typography>

        <Divider sx={{ marginBottom: 1 }} />

        <Stack spacing={1}>
          <Skeleton variant="rounded" height={90} />
          <Skeleton variant="rounded" height={30} />
        </Stack>
        
      </CardContent>
    </Card>
  );
}