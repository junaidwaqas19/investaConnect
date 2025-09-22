import React, { useState } from 'react';
import axiosClient from '../axios-client';
import { toast } from '../services/sweet-alert';

const IdeaProposalRequest = ({ idea_id, investor_id, creator_id, fetchIdea }) => {
    const [royalties, setRoyalties] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation check
        if (!royalties.trim()) {
            toast('error', 'Royalties field cannot be empty!');
            return;
        }

        const payload = {
            idea_id: idea_id,
            creator_id: creator_id,
            investor_id: investor_id,
            royalties: royalties,
        };

        try {
            console.log('Submitting payload:', payload);  // Debugging log
            const response = await axiosClient.post('/proposal-requests', payload);
            console.log('Response:', response);  // Debugging log

            toast('success', 'Idea Request Sent Successfully!');
            if (fetchIdea) {
                fetchIdea();  // Ensure fetchIdea is defined
            } else {
                console.error('fetchIdea function is not defined');
            }
        } catch (error) {
            console.error('There was an error sending the proposal request!', error);
        }
    };

    const handleRoyaltiesChange = (e) => {
        setRoyalties(e.target.value);
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="quantity-text">Place Bid:</label>
                <input
                    type="text"
                    placeholder="1 ETH"
                    className="quantity-text"
                    name="royalties"
                    value={royalties}
                    onChange={handleRoyaltiesChange}
                />
                <button type="submit" id="form-submit" className="main-button">Submit Now</button>
            </form>
        </>
    );
};

export default IdeaProposalRequest;
