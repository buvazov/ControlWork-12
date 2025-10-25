import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectComments, selectCommentsLoading} from "../../features/comments/commentsSlice.ts";
import {selectUser} from "../../features/user/usersSlice.ts";
import {useEffect, useState} from "react";
import {addComment, deleteComment, fetchComments} from "../../features/comments/commentsThunk.ts";
import {Avatar, Box, Button, Stack, TextField, Typography } from "@mui/material";

const CommentsList = ({recipeId} : {recipeId: string}) => {
    const dispatch = useAppDispatch();
    const comments = useAppSelector(selectComments);
    const loading = useAppSelector(selectCommentsLoading);
    const user = useAppSelector(selectUser);
    const [text, setText] = useState("");

    useEffect(() => {
        dispatch(fetchComments(recipeId));
    }, [dispatch, recipeId]);

    const handleAdd = async () => {
        if (!text.trim() || !user) return;
        await dispatch(addComment({ recipeId, text })).unwrap();
        setText("");
    };

    const handleDelete = async (id: string) => {
        await dispatch(deleteComment(id));
    };

    return (
        <Box sx={{width: "100%", maxWidth: 700, mt: 2}}>
            <Typography variant="h6">Comments</Typography>
            {user? (
                <Stack direction="row" spacing={1} sx={{my: 1}}>
                    <TextField fullWidth value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment..."/>
                    <Button onClick={handleAdd} variant="contained">Send</Button>
                </Stack>
            ) : (
                <Typography variant="body2">Log in to leave a comment</Typography>
            )}

            {loading ? <Typography>Loading...</Typography> : comments.map(c => (
                <Stack key={c._id} direction="row" spacing={2} alignItems="center" sx={{my: 1}}>
                    <Avatar src={c.user.avatar || undefined}/>
                    <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 600 }}>{c.user.displayName}</Typography>
                        <Typography>{c.text}</Typography>
                    </Box>
                    {(user && (user._id === c.user._id || user._id === c.recipe) && (
                        <Button color="error" onClick={() => handleDelete(c._id)}>Delete</Button>
                    ))}
                </Stack>
            ))}
        </Box>
    );
};

export default CommentsList;